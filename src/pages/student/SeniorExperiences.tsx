import { useState, useCallback, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Star, Building2, Loader2, Search, ChevronsUpDown, Check } from 'lucide-react';
import { toast } from 'sonner';
import { useRole } from '@/contexts/RoleContext';
import type { SeniorExperience, StudentProfile } from '@/types';
import { cn } from '@/lib/utils';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${star <= rating ? 'fill-warning text-warning' : 'text-muted-foreground/30'
            }`}
        />
      ))}
    </div>
  );
}

interface NewReviewForm {
  companyId: string;
  companyName: string;
  rating: number;
  reviewBody: string;
  postAnonymously: boolean;
}

const INITIAL_NEW_REVIEW: NewReviewForm = {
  companyId: '',
  companyName: '',
  rating: 0,
  reviewBody: '',
  postAnonymously: false,
};

export default function SeniorExperiences() {
  const { currentUser, accessToken } = useRole();

  const [isSenior, setIsSenior] = useState(false);
  const [canWriteReview, setCanWriteReview] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [reviews, setReviews] = useState<SeniorExperience[]>([]);
  const [companyQuery, setCompanyQuery] = useState('');
  const [newReview, setNewReview] = useState<NewReviewForm>(INITIAL_NEW_REVIEW);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  type CompanyOption = { id: string; name: string };
  const [companyOpen, setCompanyOpen] = useState(false);
  const [companySearch, setCompanySearch] = useState('');
  const [companyOptions, setCompanyOptions] = useState<CompanyOption[]>([]);
  const [isCompanyLoading, setIsCompanyLoading] = useState(false);
  const [companyFieldError, setCompanyFieldError] = useState<string | null>(null);
  
  // --- API Functions ---
  const openModal = useCallback(() => {
    setNewReview(INITIAL_NEW_REVIEW);
    setCompanyFieldError(null);
    setCompanySearch('');
    setCompanyOptions([]);
    setShowModal(true);
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    setNewReview(INITIAL_NEW_REVIEW);
    setCompanyFieldError(null);
    setCompanyOpen(false);
    setCompanySearch('');
    setCompanyOptions([]);
  }, []);

  const updateNewReview = useCallback(<K extends keyof NewReviewForm>(
    field: K,
    value: NewReviewForm[K]
  ) => {
    setNewReview((prev) => ({ ...prev, [field]: value }));
  }, []);

  // Check senior graduation status to determine if user can write reviews
  const checkStatus = useCallback(async () => {
    if (!currentUser?.id) {
      setCanWriteReview(false);
      return;
    }

    try {
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      if (accessToken) {
        headers.Authorization = `Bearer ${accessToken}`;
      }

      // First, fetch the student profile to get the numeric student_id
      const profileResponse = await fetch(`${API_BASE}/api/v1/student-profile/${currentUser.id}`, { headers });

      if (!profileResponse.ok) {
        // Profile not found or error - user cannot write reviews
        setCanWriteReview(false);
        return;
      }

      const profileData: StudentProfile = await profileResponse.json();

      // Check if we have a numeric student ID (database uses int8)
      if (!profileData.id || typeof profileData.id !== 'number') {
        setCanWriteReview(false);
        return;
      }

      console.log('Fetched student profile:', profileData.id);

      // Use new graduation-based API to determine if the student can write reviews
      const response = await fetch(
        `${API_BASE}/api/seniors/check-senior-status/${profileData.id}`,
        { headers }
      );

      if (!response.ok) {
        setCanWriteReview(false);
        return;
      }

      const data = await response.json().catch(() => null) as { canWriteReview?: boolean } | null;
      const allowed = typeof data?.canWriteReview === 'boolean' ? data.canWriteReview : false;

      setCanWriteReview(allowed);
    } catch (error) {
      // Silently handle errors - don't log to console
      setCanWriteReview(false);
    }
  }, [currentUser, accessToken]);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  // Fetch Reviews from Backend
  const fetchReviews = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_BASE}/api/v1/senior-experiences`);
      if (!response.ok) throw new Error('Failed to fetch data');
      const data = await response.json();
      const list = Array.isArray(data) ? data : [];

      setReviews(
        list.map((r: any) => {
          const belongsToCurrentUser =
            !!currentUser?.id &&
            (r.userId === currentUser.id || r.user_id === currentUser.id);

          const resolvedName =
            r.student_name ??
            r.studentName ??
            r.seniorName ??
            r.name ??
            (belongsToCurrentUser ? (currentUser?.name ?? 'You') : 'Student');

          return {
            ...r,
            // Prefer explicit student name fields; fall back to any provided name,
            // and only use a generic label as a last resort.
            seniorName: r.isAnonymous ? 'Anonymous' : resolvedName,
            companyName: r.companyName ?? 'Unknown Company',
            reviewText: r.reviewText ?? r.reviewBody ?? '',
            rating: typeof r.rating === 'number' ? r.rating : 0,
          };
        })
      );
    } catch {
      toast.error('Could not load experiences. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  // Fetch Companies (for autocomplete)
  useEffect(() => {
    if (!showModal) return;

    const controller = new AbortController();
    let cancelled = false;
    const q = companySearch.trim();

    const timer = setTimeout(async () => {
      try {
        setIsCompanyLoading(true);

        const url = new URL(`${API_BASE}/api/v1/companies`);
        if (q) url.searchParams.set('q', q);
        url.searchParams.set('limit', '20');

        const headers: HeadersInit = {};
        if (accessToken) {
          headers.Authorization = `Bearer ${accessToken}`;
        }

        const res = await fetch(url.toString(), { signal: controller.signal, headers });
        if (cancelled || controller.signal.aborted) return;
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = (await res.json().catch(() => null)) as any;
        if (cancelled || controller.signal.aborted) return;

        const list = Array.isArray(data)
          ? data
          : (data?.data ??
            data?.companies ??
            data?.rows ??
            data?.result ??
            data?.payload ??
            []);

        const options: CompanyOption[] = (Array.isArray(list) ? list : [])
          .map((c: any) => ({
            id: String(c.companyid || c.id || '').trim(),
            name: String(c.companyname || c.name || '').trim(),
          }))
          .filter((c: CompanyOption) => c.id.length > 0 && c.name.length > 0);

        if (!cancelled && !controller.signal.aborted) {
          setCompanyOptions(options);
        }
      } catch (e) {
        if (e instanceof DOMException && e.name === 'AbortError') return;
        if (!cancelled && !controller.signal.aborted) {
          setCompanyOptions([]);
        }
      } finally {
        if (!cancelled && !controller.signal.aborted) {
          setIsCompanyLoading(false);
        }
      }
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [showModal, companySearch, accessToken]);

  // Post New Review to Backend
    const handleSubmitReview = useCallback(async () => {
      const trimmedReviewBody = newReview.reviewBody.trim();

      if (!newReview.companyId) {
        const msg = 'Please select a valid company from the list.';
        setCompanyFieldError(msg);
        toast.error(msg);
        return;
      }
      if (newReview.rating < 1 || newReview.rating > 5) {
        toast.error('Please select a rating between 1 and 5');
        return;
      }
      if (!trimmedReviewBody) {
        toast.error('Please write your review');
        return;
      }

      const reviewPayload = {
        companyId: newReview.companyId,
        companyName: newReview.companyName,
        rating: newReview.rating,
        reviewText: trimmedReviewBody,
        isAnonymous: newReview.postAnonymously,
        userId: currentUser?.id,
        createdAt: new Date().toISOString(),
      };

      try {
        setIsSubmitting(true);
        const response = await fetch(`${API_BASE}/api/v1/senior-experiences`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
          },
          body: JSON.stringify(reviewPayload),
        });

        if (!response.ok) {
          const errBody = await response.json().catch(() => null) as any;
          const serverMessage =
            typeof errBody?.message === 'string'
              ? errBody.message
              : response.statusText || `HTTP ${response.status}`;

          // Backend should reject invalid company_id; show requested UX message.
          if (
            response.status === 400 &&
            (errBody?.code === 'INVALID_COMPANY' ||
              /company/i.test(serverMessage))
          ) {
            const msg = 'Please select a valid company from the list.';
            setCompanyFieldError(msg);
            toast.error(msg);
            return;
          }

          throw new Error(serverMessage);
        }

        const savedReview = await response.json();
        const normalized = {
          ...savedReview,
          seniorName: savedReview.isAnonymous
            ? 'Anonymous'
            : (savedReview.student_name ??
              savedReview.studentName ??
              savedReview.seniorName ??
              currentUser?.name ??
              'Student'),
          companyName: savedReview.companyName ?? savedReview.company ?? 'Unknown Company',
          reviewText: savedReview.reviewText ?? savedReview.reviewBody ?? '',
          rating: typeof savedReview.rating === 'number' ? savedReview.rating : 0,
        };
        setReviews((prev) => [normalized, ...prev]);
        closeModal();
        toast.success('Your review has been posted!');
      } catch (error) {
        toast.error('Failed to submit review. Try again later.');
      } finally {
        setIsSubmitting(false);
      }
    }, [newReview, currentUser, accessToken, closeModal]);

    // --- UI Handlers ---

    const normalizedCompanyQuery = companyQuery.trim().toLowerCase();
    const filteredReviews =
      normalizedCompanyQuery.length === 0
        ? reviews
        : reviews.filter((r) =>
            (r.companyName ?? '')
              .toString()
              .toLowerCase()
              .includes(normalizedCompanyQuery)
          );

    return (
      <DashboardLayout title="Senior Experiences" subtitle="Learn from those who've been there">
        <div className="space-y-6">
          {/* Header Section */}
          <div className="flex flex-col gap-4 rounded-xl bg-gradient-to-r from-primary to-primary/80 p-6 text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold">Real Stories, Real Advice</h2>
              <p className="mt-1 text-primary-foreground/80">
                Read reviews from seniors who completed internships
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <div className="flex items-center gap-2">
                <Label htmlFor="senior-toggle" className="cursor-pointer text-sm font-medium text-primary-foreground">
                  I'm a Senior
                </Label>
                <Switch
                  id="senior-toggle"
                  checked={isSenior}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      if (!canWriteReview) {
                        toast.error('Only graduated seniors can write reviews.');
                        return;
                      }
                      setIsSenior(true);
                    } else {
                      setIsSenior(false);
                    }
                  }}
                />
              </div>
              {isSenior && canWriteReview && (
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
                  onClick={openModal}
                >
                  Write Review
                </Button>
              )}
            </div>
          </div>

          {/* Company Search / Filter */}
          <div className="rounded-xl border bg-card p-4">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                aria-label="Search reviews by company"
                placeholder="Search by company name..."
                value={companyQuery}
                onChange={(e) => setCompanyQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {/* Loading State */}
          {isLoading ? (
            <div className="flex h-64 flex-col items-center justify-center gap-2">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-muted-foreground">Loading experiences...</p>
            </div>
          ) : (
            filteredReviews.length === 0 ? (
              <div className="flex h-40 items-center justify-center rounded-xl border bg-card p-6 text-center">
                <p className="text-sm text-muted-foreground">No reviews found for this company.</p>
              </div>
            ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.isArray(filteredReviews) &&
                filteredReviews.map((experience: any, index: number) => (
                <Card
                  key={experience.id || index}
                  className="card-hover flex flex-col animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {experience.isAnonymous
                            ? 'AN'
                            : (experience.seniorName?.slice(0, 2).toUpperCase() ?? 'ST')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold">
                          {experience.isAnonymous
                            ? 'Anonymous'
                            : (experience.seniorName || currentUser?.name || 'Student')}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Building2 className="h-3 w-3" />
                          {experience.companyName || 'Unknown Company'}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 pb-3">
                    <div className="mb-3">
                      <StarRating rating={experience.rating} />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      &quot;{experience.reviewText || 'No content provided'}&quot;
                    </p>
                  </CardContent>
                  <CardFooter className="flex items-center justify-between border-t pt-4">
                    <span className="text-xs text-muted-foreground">
                      {experience.createdAt
                        ? new Date(experience.createdAt).toLocaleDateString()
                        : 'Unknown date'}
                    </span>
                  </CardFooter>
                </Card>
              ))}
            </div>
            )
          )}
        </div>

        {/* Write Review Modal */}
        <Dialog open={showModal} onOpenChange={(open) => !open && closeModal()}>
          <DialogContent
            aria-describedby="write-review-description"
            aria-labelledby="write-review-title"
          >
            <DialogHeader>
              <DialogTitle id="write-review-title">Write a Review</DialogTitle>
              <DialogDescription id="write-review-description">
                Fill out the form below to share your internship experience.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Popover open={companyOpen} onOpenChange={setCompanyOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      id="company"
                      variant="outline"
                      role="combobox"
                      aria-expanded={companyOpen}
                      className={cn(
                        'w-full justify-between',
                        !newReview.companyId && 'text-muted-foreground'
                      )}
                      disabled={isSubmitting}
                    >
                      {newReview.companyName ? newReview.companyName : 'Select a company...'}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    className="w-[var(--radix-popover-trigger-width)] p-0"
                  >
                    <Command shouldFilter={false}>
                      <CommandInput
                        placeholder="Search company..."
                        value={companySearch}
                        onValueChange={(val) => {
                          setCompanySearch(val);
                          setCompanyFieldError(null);
                        }}
                      />
                      <CommandList>
                        {isCompanyLoading ? (
                          <div className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Loading...
                          </div>
                        ) : null}
                        <CommandEmpty>No companies found.</CommandEmpty>
                        <CommandGroup>
                          {companyOptions.map((c) => (
                            <CommandItem
                              key={c.id}
                              value={c.name}
                              onSelect={() => {
                                updateNewReview('companyId', c.id);
                                updateNewReview('companyName', c.name);
                                setCompanyOpen(false);
                                setCompanyFieldError(null);
                              }}
                            >
                              <Check
                                className={cn(
                                  'mr-2 h-4 w-4',
                                  newReview.companyId === c.id ? 'opacity-100' : 'opacity-0'
                                )}
                              />
                              {c.name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
                {companyFieldError ? (
                  <p className="text-sm text-destructive">{companyFieldError}</p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="rating">Rating (1–5)</Label>
                <Input
                  id="rating"
                  type="number"
                  min={1}
                  max={5}
                  value={newReview.rating || ''}
                  onChange={(e) => updateNewReview('rating', parseInt(e.target.value) || 0)}
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reviewBody">Review</Label>
                <Textarea
                  id="reviewBody"
                  placeholder="Share your experience..."
                  rows={4}
                  value={newReview.reviewBody}
                  onChange={(e) => updateNewReview('reviewBody', e.target.value)}
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
                />
              </div>
              <div className="flex items-center justify-between rounded-lg border p-3">
                <Label htmlFor="anonymous" className="cursor-pointer font-normal">
                  Post anonymously
                </Label>
                <Switch
                  id="anonymous"
                  checked={newReview.postAnonymously}
                  onCheckedChange={(checked) => updateNewReview('postAnonymously', checked)}
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={closeModal} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="button" onClick={handleSubmitReview} disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Submit Review
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DashboardLayout>
    );
  }