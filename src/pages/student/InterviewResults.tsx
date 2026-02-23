import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, FileText, Loader2, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { useRole } from '@/contexts/RoleContext';
import { fetchInterviewResultsByUserId } from '@/lib/interviewResultsApi';
import type { InterviewResult } from '@/types';
import { cn } from '@/lib/utils';

export default function InterviewResults() {
  const { currentUser, accessToken } = useRole();
  const [results, setResults] = useState<InterviewResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!currentUser?.id) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    fetchInterviewResultsByUserId(currentUser.id, accessToken ?? undefined)
      .then(setResults)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load results'))
      .finally(() => setLoading(false));
  }, [currentUser?.id, accessToken]);

  const formatDate = (dateStr: string | null | undefined) => {
    if (!dateStr) return '—';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const resultVariant = (result: string) => {
    const r = (result || '').toLowerCase();
    if (r === 'passed') return { icon: CheckCircle2, className: 'bg-success/10 text-success border-success/30', label: 'Passed' };
    if (r === 'failed') return { icon: XCircle, className: 'bg-destructive/10 text-destructive border-destructive/30', label: 'Failed' };
    return { icon: AlertCircle, className: 'bg-muted text-muted-foreground border-muted', label: result || '—' };
  };

  return (
    <DashboardLayout
      title="Interview Results"
      subtitle="Your interview results from companies"
    >
      <div className="space-y-4">
        {error && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        <Card>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <Loader2 className="h-10 w-10 animate-spin text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground">Loading interview results…</p>
              </div>
            ) : results.length > 0 ? (
              <ul className="divide-y">
                {results.map((item) => {
                  const variant = resultVariant(item.result);
                  const Icon = variant.icon;
                  return (
                    <li key={item.id}>
                      <div className="flex flex-wrap items-start gap-4 p-4 sm:gap-6">
                        <div className="flex shrink-0 items-center justify-center rounded-lg bg-primary/10 p-3 text-primary">
                          <Building2 className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="font-semibold text-foreground">
                            {item.companyName ?? '—'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {item.name && <span>{item.name}</span>}
                            {item.major && (
                              <span className="ml-2">
                                · {item.major}
                                {item.year ? ` (${item.year})` : ''}
                              </span>
                            )}
                          </p>
                          {item.notes && (
                            <p className="text-sm text-muted-foreground flex items-start gap-2 mt-2">
                              <FileText className="h-4 w-4 shrink-0 mt-0.5" />
                              <span>{item.notes}</span>
                            </p>
                          )}
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <Badge
                            variant="outline"
                            className={cn('gap-1', variant.className)}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            {variant.label}
                          </Badge>
                          {(item.createdAt || item.updatedAt) && (
                            <span className="text-xs text-muted-foreground">
                              {formatDate(item.updatedAt ?? item.createdAt)}
                            </span>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <FileText className="h-12 w-12 text-muted-foreground/50 mb-3" />
                <p className="font-medium">No interview results yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Results will appear here after companies submit interview outcomes.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
