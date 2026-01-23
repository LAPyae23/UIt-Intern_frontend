import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Circle, Calendar, X, Building2 } from 'lucide-react';
import { mockApplications } from '@/data/mockData';
import { ApplicationStatus } from '@/types';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const statusSteps: { key: ApplicationStatus; label: string }[] = [
  { key: 'applied', label: 'Applied' },
  { key: 'cv-review', label: 'CV Review' },
  { key: 'interview-invite', label: 'Interview Invite' },
  { key: 'result', label: 'Result' },
];

function getStatusIndex(status: ApplicationStatus): number {
  return statusSteps.findIndex((step) => step.key === status);
}

interface ApplicationStepperProps {
  currentStatus: ApplicationStatus;
}

function ApplicationStepper({ currentStatus }: ApplicationStepperProps) {
  const currentIndex = getStatusIndex(currentStatus);

  return (
    <div className="flex items-center justify-between">
      {statusSteps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div key={step.key} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors',
                  isCompleted
                    ? 'border-success bg-success text-success-foreground'
                    : isCurrent
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-muted-foreground/30 bg-background text-muted-foreground'
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Circle className="h-3 w-3 fill-current" />
                )}
              </div>
              <span
                className={cn(
                  'mt-2 text-xs font-medium',
                  isCurrent ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {step.label}
              </span>
            </div>
            {index < statusSteps.length - 1 && (
              <div
                className={cn(
                  'h-0.5 flex-1 mx-2',
                  index < currentIndex ? 'bg-success' : 'bg-muted-foreground/30'
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function MyApplications() {
  const applications = mockApplications.filter((a) => a.studentId === '1');

  const handleAcceptInterview = (applicationId: string) => {
    toast.success('Interview accepted! Check your email for details.');
  };

  const handleDeclineInterview = (applicationId: string) => {
    toast.info('Interview declined. The company has been notified.');
  };

  return (
    <DashboardLayout title="My Applications" subtitle="Track your application progress">
      <div className="space-y-6">
        {/* Summary */}
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="px-3 py-1">
            {applications.length} Applications
          </Badge>
          <Badge className="bg-success/10 text-success px-3 py-1">
            {applications.filter((a) => a.status === 'interview-invite').length} Interviews
          </Badge>
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          {applications.map((application, index) => (
            <Card
              key={application.id}
              className="card-hover animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <Building2 className="h-7 w-7 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{application.internshipTitle}</h3>
                        <p className="text-muted-foreground">{application.companyName}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Applied on{' '}
                          {new Date(application.appliedAt).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>
                    {application.status === 'interview-invite' && application.interviewDate && (
                      <Badge className="bg-success text-success-foreground gap-1">
                        <Calendar className="h-3 w-3" />
                        Interview:{' '}
                        {new Date(application.interviewDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </Badge>
                    )}
                  </div>

                  {/* Stepper */}
                  <div className="rounded-lg bg-muted/50 p-4">
                    <ApplicationStepper currentStatus={application.status} />
                  </div>

                  {/* Interview Actions */}
                  {application.status === 'interview-invite' && (
                    <div className="flex items-center justify-end gap-3 border-t pt-4">
                      <Button
                        variant="outline"
                        className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => handleDeclineInterview(application.id)}
                      >
                        <X className="mr-2 h-4 w-4" />
                        Decline
                      </Button>
                      <Button
                        className="bg-success hover:bg-success/90 text-success-foreground"
                        onClick={() => handleAcceptInterview(application.id)}
                      >
                        <Check className="mr-2 h-4 w-4" />
                        Accept Interview
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {applications.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Building2 className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <h3 className="text-lg font-medium">No applications yet</h3>
            <p className="text-sm text-muted-foreground">
              Start browsing internships and apply to get started
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
