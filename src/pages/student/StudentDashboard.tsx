import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { FileText, Calendar, Eye, AlertTriangle, X, ArrowRight, Briefcase } from 'lucide-react';
import { mockApplications, mockInternships } from '@/data/mockData';
import { Link } from 'react-router-dom';

export default function StudentDashboard() {
  const [showWarning, setShowWarning] = useState(true);
  const activeApplications = mockApplications.filter((a) => a.studentId === '1');
  const applicationCount = activeApplications.length;
  const maxApplications = 3;
  const hasReachedLimit = applicationCount >= maxApplications;

  const interviewsScheduled = activeApplications.filter(
    (a) => a.status === 'interview-invite'
  ).length;

  const recentInternships = mockInternships.slice(0, 3);

  return (
    <DashboardLayout title="Dashboard" subtitle="Welcome back, Alex!">
      <div className="space-y-6">
        {/* Warning Alert */}
        {hasReachedLimit && showWarning && (
          <Alert variant="destructive" className="animate-fade-in border-warning/50 bg-warning/10">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <AlertTitle className="text-warning">Application Limit Reached</AlertTitle>
            <AlertDescription className="text-warning/80">
              You have reached the limit of 3 active applications. Please wait for a result before applying to more internships.
            </AlertDescription>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 h-6 w-6 text-warning hover:bg-warning/20"
              onClick={() => setShowWarning(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </Alert>
        )}

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
          <StatCard
            title="Active Applications"
            value={`${applicationCount}/${maxApplications}`}
            subtitle={hasReachedLimit ? 'Limit reached' : `${maxApplications - applicationCount} remaining`}
            icon={FileText}
            variant={hasReachedLimit ? 'warning' : 'primary'}
          />
          <StatCard
            title="Interviews Scheduled"
            value={interviewsScheduled}
            subtitle="Upcoming interviews"
            icon={Calendar}
            variant="success"
          />
          <StatCard
            title="Profile Views"
            value={24}
            subtitle="This week"
            icon={Eye}
            trend={{ value: 12, isPositive: true }}
            variant="info"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Applications */}
          <Card className="card-hover">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Recent Applications</CardTitle>
                <CardDescription>Track your application progress</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/student/applications">
                  View all <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeApplications.slice(0, 3).map((application) => {
                const statusProgress = {
                  applied: 25,
                  'cv-review': 50,
                  'interview-invite': 75,
                  result: 100,
                };
                return (
                  <div key={application.id} className="space-y-2 rounded-lg border p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{application.internshipTitle}</p>
                        <p className="text-sm text-muted-foreground">{application.companyName}</p>
                      </div>
                      <Badge
                        variant={application.status === 'interview-invite' ? 'default' : 'secondary'}
                        className={
                          application.status === 'interview-invite'
                            ? 'bg-success text-success-foreground'
                            : ''
                        }
                      >
                        {application.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Progress</span>
                        <span>{statusProgress[application.status]}%</span>
                      </div>
                      <Progress value={statusProgress[application.status]} className="h-2" />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Recommended Internships */}
          <Card className="card-hover">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Recommended for You</CardTitle>
                <CardDescription>Based on your profile</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/student/browse">
                  Browse all <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentInternships.map((internship) => (
                <div
                  key={internship.id}
                  className="flex items-start gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="font-medium leading-none">{internship.title}</p>
                    <p className="text-sm text-muted-foreground">{internship.companyName}</p>
                    <div className="flex items-center gap-2 pt-1">
                      <Badge variant="outline" className="text-xs">
                        {internship.location}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {internship.slotsAvailable} slots
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
