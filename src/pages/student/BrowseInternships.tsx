import { useState, useMemo, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, MapPin, Briefcase, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useRole } from '@/contexts/RoleContext';
import { getApiErrorMessage } from '@/lib/utils';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const MAJOR_OPTIONS = [
  'All Majors',
  'Computer Science',
  'Data Science',
  'Software Engineering',
  'Information Technology',
  'UX Design',
  'Cloud / DevOps',
];

export default function BrowseInternships() {
  const { currentUser, accessToken } = useRole();

  const [internships, setInternships] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [majorFilter, setMajorFilter] = useState<string>('All Majors');
  const [loadingId, setLoadingId] = useState<string | null>(null);
  
  // လျှောက်ထားပြီးသား Post ID များကို သိမ်းဆည်းရန် State
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  const activeCount = appliedIds.length;
  const hasReachedLimit = activeCount >= 3;

  // ၁။ Internship အားလုံးကို Fetch လုပ်ခြင်း
  useEffect(() => {
    const fetchInternships = async () => {
      try {
        setIsLoading(true);

        const response = await fetch(`${API_BASE}/api/posts/approved`, {
          method: 'GET',
          headers: {
            apikey: SUPABASE_KEY as string,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch internships: HTTP ${response.status}`);
        }

        const data: any = await response.json();
        const list: any[] = Array.isArray(data)
          ? data
          : (Array.isArray(data?.posts) ? data.posts : []);

        if (!Array.isArray(list)) {
          setInternships([]);
          return;
        }
      const mapped = list
        .filter((post: any) => post != null && post.status === 'approved')
        .map((post: any) => {
          // 1. Look for 'id' because that's what's in your PostResponseDto
          const id = String(post.id ?? post.postId ?? '').trim();
          
          if (!id || id === 'null' || id === 'undefined') return null;
          
          console.log(post.companyname);

          return {
            id,
            title: post.title ?? 'Untitled',
            // 2. Look for 'companyname' (lowercase n) as per your DTO
            companyName: post.companyname ?? 'Verified Partner',
            location: post.location ?? 'Unknown',
            description: post.description ?? '',
            employmentType: post.duration ?? 'full-time',
            slotsAvailable: post.positions ?? 0,
            requirements: Array.isArray(post.requiredMajors) ? post.requiredMajors : [],
            skills: Array.isArray(post.requiredSkills) ? post.requiredSkills : []
          };
        })
        .filter(Boolean);

        setInternships(mapped);
      } catch (e) {
        console.error(e);
        setInternships([]);
        toast.error('Could not load internships. Please check your connection.', e.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInternships();
  }, []);

  // ၂။ လက်ရှိကျောင်းသား လျှောက်ထားပြီးသော ID များကို Fetch လုပ်ခြင်း
  useEffect(() => {
    if (!currentUser?.id) return;
    const fetchAppliedIds = async () => {
      try {
        const headers: Record<string, string> = { apikey: SUPABASE_KEY as string };
        if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;
        const res = await fetch(
          `${API_BASE}/api/applications/applied-ids/${currentUser.id}`,
          { headers }
        );
        if (!res.ok) return;
        const data = await res.json().catch(() => ({}));
        const ids = Array.isArray(data?.appliedIds) ? data.appliedIds : [];
        setAppliedIds(ids.map((id: unknown) => String(id)));
      } catch {
        // ignore
      }
    };
    fetchAppliedIds();
  }, [currentUser?.id, accessToken]);

  const locations = useMemo(() => {
    const set = new Set(
      internships
        .map((i) => i.location as string | undefined)
        .filter((loc): loc is string => !!loc)
    );
    return ['All Locations', ...Array.from(set).sort()];
  }, [internships]);

  const filteredInternships = useMemo(() => {
    return internships.filter((internship) => {
      const title = (internship.title ?? '').toString();
      const companyName = (internship.companyName ?? '').toString();
      const description = (internship.description ?? '').toString();
      const location = (internship.location ?? '').toString();
      const requirements: string[] = Array.isArray(internship.requirements)
        ? internship.requirements
        : [];

      const matchesSearch =
        !searchQuery ||
        title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLocation =
        locationFilter === 'all' || location === locationFilter;

      const matchesMajor = (() => {
        if (majorFilter === 'All Majors') return true;
        const selected = majorFilter.toLowerCase();

        const inRequirements = requirements.some((r) =>
          String(r ?? '').toLowerCase().includes(selected)
        );

        const inTitleOrDescription =
          title.toLowerCase().includes(selected) ||
          description.toLowerCase().includes(selected);

        return inRequirements || inTitleOrDescription;
      })();

      return matchesSearch && matchesLocation && matchesMajor;
    });
  }, [internships, searchQuery, locationFilter, majorFilter]);

  // ၃။ Apply လုပ်မည့် Function
  const handleQuickApply = async (internshipId: string) => {
    if (!currentUser) return;
    
    if (hasReachedLimit) {
      toast.error('You have reached the limit of 3 active applications. Please wait for a result.');
      return;
    }

    setLoadingId(internshipId);
    
    try {
      const headers: Record<string, string> = {
        apikey: SUPABASE_KEY as string,
        'Content-Type': 'application/json',
      };
      if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;
      
      const response = await fetch(`${API_BASE}/api/applications/quick-apply`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          studentId: currentUser.id,
          companyRequestId: internshipId,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        toast.success('Applied successfully! Your profile has been sent.');
        // အောင်မြင်ပါက appliedIds ထဲသို့ ချက်ချင်းပေါင်းထည့်ပေးပါမည်
        setAppliedIds((prev) => [...prev, internshipId]);
      } else {
        const errorMessage = data.message || '';
        
        // Backend မှ Already applied ဟုပြန်လာပါက 
        if (errorMessage.includes("Already applied")) {
          toast.info('You have already applied for this position.');
          setAppliedIds((prev) => 
            prev.includes(internshipId) ? prev : [...prev, internshipId]
          );
        } else {
          toast.error(getApiErrorMessage(data, 'Could not apply.'));
        }
      }
    } catch (err) {
      console.error("Apply error:", err);
      toast.error('An unexpected error occurred. Please try again.');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <DashboardLayout title="Browse Internships" subtitle="Find and apply to internships">
      <div className="space-y-6">
        {/* Search and filters */}
        <Card>
          <CardContent className="p-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by title, company, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((loc) => (
                      <SelectItem
                        key={loc}
                        value={loc === 'All Locations' ? 'all' : loc}
                      >
                        {loc}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-muted-foreground" />
                <Select value={majorFilter} onValueChange={setMajorFilter}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Major" />
                  </SelectTrigger>
                  <SelectContent>
                    {MAJOR_OPTIONS.map((major) => (
                      <SelectItem key={major} value={major}>
                        {major}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Internship cards / loading / error */}
        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredInternships.map((internship) => {
                // ၄။ လျှောက်ထားပြီးခြင်း ရှိမရှိ စစ်ဆေးခြင်း
                const isApplied = appliedIds.includes(internship.id);
                const isApplying = loadingId === internship.id;
                const applyDisabled = isApplied || hasReachedLimit || isApplying;

                return (
                  <Card key={internship.id} className="flex flex-col border-2">
                    <CardHeader className="pb-2">
                      <h3 className="text-lg font-semibold leading-tight">
                        {internship.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {internship.companyName}
                      </p>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="gap-1 text-xs">
                          <MapPin className="h-3 w-3" />
                          {internship.location}
                        </Badge>
                        <Badge variant="secondary" className="text-xs capitalize">
                          {String(internship.employmentType ?? 'full-time').replace(/-/g, ' ')}
                        </Badge>
                        <Badge variant="default" className="text-xs">
                          {internship.slotsAvailable} slots available
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {internship.description}
                      </p>
                    </CardContent>
                    <CardFooter>
                      {/* ၅။ Apply Button ကို အခြေအနေအလိုက် ပြောင်းလဲခြင်း */}
                      <Button
                        className="w-full"
                        onClick={() => handleQuickApply(internship.id)}
                        disabled={applyDisabled}
                        variant={isApplied ? "outline" : "default"}
                      >
                        {isApplying
                          ? 'Applying...'
                          : isApplied
                            ? 'Already Applied'
                            : hasReachedLimit
                              ? 'Limit Reached (3/3)'
                              : 'Quick Apply'}
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>

            {filteredInternships.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                <p>No internships match your filters. Try adjusting search or filters.</p>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}