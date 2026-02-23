import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useNavigate, Link } from 'react-router-dom';
import { getApiErrorMessage } from '@/lib/utils';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    studentCode: '',
    major: '',
    year: '',
    phone: '',
    skills: '',
    resumeUrl: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (!formData.email || !formData.username || !formData.studentCode) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/api/v1/user/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
          studentCode: formData.studentCode,
          major: formData.major || null,
          year: formData.year || null,
          phone: formData.phone || null,
          skills: formData.skills || null,
          resumeUrl: formData.resumeUrl || null
        }),
      });

      const text = await response.text();
      let data: { message?: string; data?: unknown } = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        // If response is not JSON, treat as string message
        if (response.ok) {
          toast.success('Registration successful! Please check your email for confirmation.');
          navigate('/login');
          return;
        } else {
          toast.error(text || 'Registration failed');
          return;
        }
      }

      if (response.ok) {
        toast.success(data.message || 'Registration successful! Please check your email for confirmation.');
        navigate('/login');
      } else {
        toast.error(getApiErrorMessage(data, 'Registration failed. Please try again.'));
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network or server error';
      toast.error(msg.includes('Failed to fetch') || msg.includes('NetworkError')
        ? 'Cannot reach server. Is the backend running?'
        : 'Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-muted/50">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <img src="/uit-logo.png" alt="UiT" className="h-16 w-16 object-contain" />
          </div>
          <CardTitle className="text-2xl text-center">UIt-Internship</CardTitle>
          <p className="text-sm text-center text-muted-foreground">Student Registration — Create your account</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="username">Full Name <span className="text-red-500">*</span></Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="John Doe"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address <span className="text-red-500">*</span></Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="student@uit.edu.mm"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password <span className="text-red-500">*</span></Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password <span className="text-red-500">*</span></Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studentCode">Student Code <span className="text-red-500">*</span></Label>
                <Input
                  id="studentCode"
                  name="studentCode"
                  type="text"
                  placeholder="STU-001"
                  value={formData.studentCode}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="major">Major</Label>
                <Input
                  id="major"
                  name="major"
                  type="text"
                  placeholder="Software Engineering"
                  value={formData.major}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Year</Label>
                <Input
                  id="year"
                  name="year"
                  type="text"
                  placeholder="1st year, Sem-1"
                  value={formData.year}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="0912345678"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="skills">Skills (Comma separated)</Label>
              <Input
                id="skills"
                name="skills"
                type="text"
                placeholder="Java, React, Spring Boot"
                value={formData.skills}
                onChange={handleChange}
              />
              <p className="text-xs text-muted-foreground">Separate multiple skills with commas</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="resume">CV/Resume (Optional)</Label>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Input
                    id="resume"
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
                        const res = await fetch(`${API_BASE}/api/v1/upload/cv`, {
                          method: 'POST',
                          body: fd,
                        });
                        const data = await res.json();
                        if (data.success === 1 && data.url) {
                          setFormData((prev) => ({ ...prev, resumeUrl: data.url }));
                          toast.success('PDF uploaded');
                        } else {
                          toast.error(getApiErrorMessage(data, 'Upload failed'));
                        }
                      } catch {
                        toast.error('Upload failed');
                      }
                      e.target.value = '';
                    }}
                  />
                  <span className="text-xs text-muted-foreground">PDF, max 5 MB</span>
                </div>
                <span className="text-xs text-muted-foreground">— or paste a link —</span>
                <Input
                  id="resumeUrl"
                  name="resumeUrl"
                  type="url"
                  placeholder="https://drive.google.com/... or direct PDF URL"
                  value={formData.resumeUrl}
                  onChange={handleChange}
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="text-primary hover:underline">
                Sign in here
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
