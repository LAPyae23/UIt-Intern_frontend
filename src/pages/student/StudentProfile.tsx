import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Save, User, FileText, CheckCircle2, XCircle, Clock, Image as ImageIcon, GraduationCap, Award, Calendar, Mail } from 'lucide-react';
import { useRole } from '@/contexts/RoleContext';
import { getApiErrorMessage } from '@/lib/utils';
import type { StudentProfile, ProfileStatus } from '@/types';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export default function StudentProfile() {
  const { currentUser, accessToken } = useRole();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    major: '',
    year: '',
    gpa: '',
    about: '',
    resumeUrl: '',
    imageUrl: '',
    phone: '',
    studentCode: '',
    skills: '',
    feCerificateUrl: '',
    japaneseCerificateUrl: '',
    createdAt: ''
  });
  const [profileStatus, setProfileStatus] = useState<ProfileStatus | null>(null);
  const [imageError, setImageError] = useState(false);

  // Fetch current profile when component mounts or session (user/token) changes
  useEffect(() => {
    const fetchProfile = async () => {
      if (!currentUser?.id) {
        setFetching(false);
        return;
      }

      try {
        const headers: HeadersInit = {
          'Content-Type': 'application/json'
        };
        if (accessToken) {
          headers['Authorization'] = `Bearer ${accessToken}`;
        }

        const res = await fetch(`${API_BASE}/api/student-profiles/me`, {
          headers,
          method: 'GET'
        });
        
        if (res.ok) {
          const data: StudentProfile = await res.json();
          console.log('Profile data received:', data); // Debug log
          
          // Convert skills array to comma-separated string if needed
          const skillsString = data.skills 
            ? (Array.isArray(data.skills) ? data.skills.join(', ') : data.skills)
            : (data.skillsString || '');
          
          // Bind the data to form fields
          setFormData({
            name: data.name || currentUser.name || '',
            email: data.email || currentUser.email || '',
            major: data.major || '',
            year: data.year || '',
            gpa: data.gpa || '',
            about: data.about || '',
            resumeUrl: data.cvUrl || '',
            imageUrl: data.imageUrl || '',
            phone: data.phone || '',
            studentCode: data.studentCode || '',
            skills: skillsString,
            feCerificateUrl: data.feCerificateUrl || (data as { feCertificateUrl?: string }).feCertificateUrl || '',
            japaneseCerificateUrl: data.japaneseCerificateUrl || (data as { japaneseCertificateUrl?: string }).japaneseCertificateUrl || '',
            createdAt: data.createdAt || ''
          });
          
          setProfileStatus(data.status || null);
          setImageError(false);
          
          toast.success('Profile loaded successfully');
        } else if (res.status === 404) {
          // Profile doesn't exist yet, that's okay - use current user data as fallback
          setFormData({
            name: currentUser.name || '',
            email: currentUser.email || '',
            major: '',
            year: '',
            gpa: '',
            about: '',
            resumeUrl: '',
            imageUrl: '',
            phone: '',
            studentCode: '',
            skills: '',
            feCerificateUrl: '',
            japaneseCerificateUrl: '',
            createdAt: ''
          });
          setProfileStatus(null);
          toast.info('Profile not found. You can create one by saving.');
        } else if (res.status === 401) {
          setFormData({
            name: currentUser.name || '',
            email: currentUser.email || '',
            major: '',
            year: '',
            gpa: '',
            about: '',
            resumeUrl: '',
            imageUrl: '',
            phone: '',
            studentCode: '',
            skills: '',
            feCerificateUrl: '',
            japaneseCerificateUrl: '',
            createdAt: ''
          });
          setProfileStatus(null);
          toast.error('Session expired or invalid. Please sign in again.');
        } else if (res.status >= 500) {
          setFormData({
            name: currentUser.name || '',
            email: currentUser.email || '',
            major: '',
            year: '',
            gpa: '',
            about: '',
            resumeUrl: '',
            imageUrl: '',
            phone: '',
            studentCode: '',
            skills: '',
            feCerificateUrl: '',
            japaneseCerificateUrl: '',
            createdAt: ''
          });
          setProfileStatus(null);
          toast.error('Server error loading profile. You can still edit and save below.');
        } else {
          const errorText = await res.text();
          console.error('Failed to load profile:', res.status, errorText);
          toast.error(`Failed to load profile: ${res.status}`);
        }
      } catch (error) {
        console.error('Connection error while loading profile:', error);
        toast.error('Connection error while loading profile. Please check if the backend is running.');
        setFormData({
          name: currentUser.name || '',
          email: currentUser.email || '',
          major: '',
          year: '',
          gpa: '',
          about: '',
          resumeUrl: '',
          imageUrl: '',
          phone: '',
          studentCode: '',
          skills: '',
          feCerificateUrl: '',
          japaneseCerificateUrl: '',
          createdAt: ''
        });
        setProfileStatus(null);
      } finally {
        setFetching(false);
      }
    };
    
    fetchProfile();
  }, [currentUser?.id, accessToken]);

  const handleSave = async () => {
    if (!currentUser?.id) {
      toast.error('You must be logged in to save your profile.');
      return;
    }

    setLoading(true);
    try {
      const headers: HeadersInit = {
        'Content-Type': 'application/json'
      };
      if (accessToken) {
        headers['Authorization'] = `Bearer ${accessToken}`;
      }

      const response = await fetch(`${API_BASE}/api/v1/student-profile/update/${currentUser.id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          major: formData.major,
          year: formData.year,
          gpa: formData.gpa,
          about: formData.about,
          cvUrl: formData.resumeUrl,
          imageUrl: formData.imageUrl,
          phone: formData.phone,
          studentCode: formData.studentCode,
          skills: formData.skills,
          feCerificateUrl: formData.feCerificateUrl,
          japaneseCerificateUrl: formData.japaneseCerificateUrl,
        }),
      });

      if (response.ok) {
        const updatedData: StudentProfile = await response.json();
        setProfileStatus(updatedData.status ?? null);
        if (response.status === 200) {
          toast.success('Profile saved successfully!');
        }
      } else if (response.status >= 500) {
        const errorData = await response.json().catch(() => ({}));
        toast.error(getApiErrorMessage(errorData as { message?: string; data?: unknown }, 'Server error. Please try again later.'));
      } else {
        const errorData = await response.json().catch(() => ({}));
        toast.error(getApiErrorMessage(errorData as { message?: string; data?: unknown }, 'Save failed.'));
      }
    } catch (error) {
      const msg = `${API_BASE}`.startsWith('http')
        ? `Cannot reach the server at ${API_BASE}. Make sure the backend is running (e.g. on port 9090).`
        : 'Connection error. Check that the backend server is running.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };
  if (fetching) {
    return (
      <DashboardLayout title="My Profile">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center py-8">Loading profile...</div>
        </div>
      </DashboardLayout>
    );
  }

  const getStatusBadge = () => {
    if (!profileStatus) return null;
    
    const statusConfig = {
      approved: { label: 'Approved', icon: CheckCircle2, className: 'bg-green-500/10 text-green-700 dark:text-green-400' },
      rejected: { label: 'Rejected', icon: XCircle, className: 'bg-red-500/10 text-red-700 dark:text-red-400' },
      pending: { label: 'Pending', icon: Clock, className: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400' }
    };
    
    const config = statusConfig[profileStatus];
    const Icon = config.icon;
    
    return (
      <Badge variant="outline" className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const skillsList = formData.skills
    ? formData.skills.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image must be under 2 MB');
      return;
    }
    const fd = new FormData();
    fd.append('file', file);
    try {
      const headers: HeadersInit = {};
      if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;
      const res = await fetch(`${API_BASE}/api/v1/upload/image`, {
        method: 'POST',
        headers,
        body: fd,
      });
      const data = await res.json();
      if (data.success === 1 && data.url) {
        setFormData((prev) => ({ ...prev, imageUrl: data.url }));
        setImageError(false);
        toast.success('Image uploaded successfully');
      } else {
        toast.error(getApiErrorMessage(data, 'Upload failed'));
      }
    } catch {
      toast.error('Upload failed. Check connection.');
    }
    e.target.value = '';
  };

  return (
    <DashboardLayout title="My Profile">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header: Avatar + Name + Email + Status (like reference) */}
        <Card className="overflow-hidden">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <label className="group relative cursor-pointer block shrink-0 w-[100px] h-[100px] rounded-full overflow-hidden border-2 border-muted bg-muted">
                  {imageError ? (
                    <div className="w-full h-full flex items-center justify-center"><User className="h-12 w-12 text-muted-foreground" /></div>
                  ) : formData.imageUrl ? (
                    <img
                      src={formData.imageUrl}
                      alt="Profile"
                      className="w-full h-full object-cover"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center"><User className="h-12 w-12 text-muted-foreground" /></div>
                  )}
                  <Input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,.gif"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleImageUpload}
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 rounded-full transition-opacity text-white text-xs font-medium">Change photo</span>
                </label>
                <div className="space-y-1 min-w-0">
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full name"
                    className="text-lg font-semibold border-0 px-0 h-auto focus-visible:ring-0 bg-transparent"
                  />
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@uit.edu.mm"
                    className="text-sm text-muted-foreground border-0 px-0 h-auto focus-visible:ring-0 bg-transparent"
                  />
                </div>
              </div>
              <div className="shrink-0">{getStatusBadge()}</div>
            </div>
          </CardContent>
        </Card>

        {/* 4 Info Cards (2x2 grid) */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-muted p-2">
                  <GraduationCap className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">Major</p>
                  <Input
                    value={formData.major}
                    onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                    placeholder="e.g. Computer Science"
                    className="border-0 px-0 h-auto focus-visible:ring-0 bg-transparent font-medium"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-muted p-2">
                  <Award className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">GPA</p>
                  <Input
                    value={formData.gpa}
                    onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                    placeholder="e.g. 3.80"
                    className="border-0 px-0 h-auto focus-visible:ring-0 bg-transparent font-medium"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-muted p-2">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">Year</p>
                  <Input
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="e.g. Year 3"
                    className="border-0 px-0 h-auto focus-visible:ring-0 bg-transparent font-medium"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-muted p-2">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">Email</p>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@uit.edu.mm"
                    className="border-0 px-0 h-auto focus-visible:ring-0 bg-transparent font-medium"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* About */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">About</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={formData.about}
              onChange={(e) => setFormData({ ...formData, about: e.target.value })}
              placeholder="Passionate about building user-centric applications..."
              rows={4}
              className="resize-none border-0 px-0 focus-visible:ring-0 min-h-[80px]"
            />
          </CardContent>
        </Card>

        {/* Skills - as tags */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Skills</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {skillsList.map((skill) => (
                <Badge key={skill} variant="secondary" className="px-3 py-1 font-normal">
                  {skill}
                </Badge>
              ))}
              {skillsList.length === 0 && (
                <span className="text-sm text-muted-foreground">No skills added yet</span>
              )}
            </div>
            <div className="pt-2 border-t">
              <Label className="text-xs text-muted-foreground">Edit skills (comma separated)</Label>
              <Input
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                placeholder="React, TypeScript, Node.js, Python"
                className="mt-1"
              />
            </div>
          </CardContent>
        </Card>

        {/* Resume / CV + Phone & Student Code */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Resume / CV</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Resume / CV (PDF upload or link)</Label>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Input
                    type="file"
                    accept=".pdf,application/pdf"
                    className="max-w-xs cursor-pointer"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      if (file.size > 5 * 1024 * 1024) {
                        toast.error('File must be under 5 MB');
                        return;
                      }
                      const fd = new FormData();
                      fd.append('file', file);
                      try {
                        const headers: HeadersInit = {};
                        if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;
                        const res = await fetch(`${API_BASE}/api/v1/upload/cv`, {
                          method: 'POST',
                          headers,
                          body: fd,
                        });
                        const data = await res.json();
                        if (data.success === 1 && data.url) {
                          setFormData((prev) => ({ ...prev, resumeUrl: data.url }));
                          toast.success('PDF uploaded successfully');
                        } else {
                          toast.error(getApiErrorMessage(data, 'Upload failed'));
                        }
                      } catch {
                        toast.error('Upload failed. Check connection.');
                      }
                      e.target.value = '';
                    }}
                  />
                  <span className="text-xs text-muted-foreground">PDF, max 5 MB</span>
                </div>
                <span className="text-xs text-muted-foreground">— or paste a link —</span>
                <Input 
                  type="url"
                  value={formData.resumeUrl} 
                  onChange={(e) => setFormData({...formData, resumeUrl: e.target.value})} 
                  placeholder="https://drive.google.com/... or direct PDF URL"
                />
              </div>
              <p className="text-xs text-muted-foreground">Upload a PDF from your device or paste a Google Drive / PDF URL. Changing this will reset "Verified" until Admin approves.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="09123456789"
                />
              </div>
              <div className="space-y-2">
                <Label>Student Code</Label>
                <Input
                  value={formData.studentCode}
                  onChange={(e) => setFormData({ ...formData, studentCode: e.target.value })}
                  placeholder="UIT-2024-001"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Certificates: FE & Japanese certificate URLs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Award className="h-5 w-5" /> Certificates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>FE Certificate URL</Label>
              <Input
                type="url"
                value={formData.feCerificateUrl}
                onChange={(e) => setFormData({ ...formData, feCerificateUrl: e.target.value })}
                placeholder="https://... (link to your FE certificate)"
              />
            </div>
            <div className="space-y-2">
              <Label>Japanese Certificate URL</Label>
              <Input
                type="url"
                value={formData.japaneseCerificateUrl}
                onChange={(e) => setFormData({ ...formData, japaneseCerificateUrl: e.target.value })}
                placeholder="https://... (link to your Japanese certificate)"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={loading} className="gap-2">
            <Save className="h-4 w-4" /> {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}