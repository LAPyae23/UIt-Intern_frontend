import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Users, Calendar, TrendingUp } from 'lucide-react';
import { mockInternships, mockApplications } from '@/data/mockData';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const applicationTrends = [
  { day: 'Mon', applications: 4 },
  { day: 'Tue', applications: 7 },
  { day: 'Wed', applications: 5 },
  { day: 'Thu', applications: 12 },
  { day: 'Fri', applications: 9 },
  { day: 'Sat', applications: 3 },
  { day: 'Sun', applications: 6 },
];

export default function CompanyDashboard() {
  const companyInternships = mockInternships.filter((i) => i.companyId === '1');
  const activePostsCount = companyInternships.filter((i) => i.published).length;
  const totalApplicants = mockApplications.filter((a) =>
    companyInternships.some((i) => i.id === a.internshipId)
  ).length;
  const interviewsToday = mockApplications.filter(
    (a) => a.status === 'interview-invite' && a.internshipId
  ).length;

  return (
    <DashboardLayout title="Company Dashboard" subtitle="Manage your internship programs">
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
          <StatCard
            title="Active Job Posts"
            value={activePostsCount}
            subtitle="Currently published"
            icon={Briefcase}
            variant="primary"
          />
          <StatCard
            title="Total Applicants"
            value={totalApplicants}
            subtitle="Across all positions"
            icon={Users}
            trend={{ value: 23, isPositive: true }}
            variant="success"
          />
          <StatCard
            title="Interviews Today"
            value={interviewsToday}
            subtitle="Scheduled for today"
            icon={Calendar}
            variant="info"
          />
        </div>

        {/* Application Trends Chart */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Application Trends
            </CardTitle>
            <CardDescription>Applications received over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={applicationTrends}>
                  <defs>
                    <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(225, 73%, 57%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(225, 73%, 57%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="day"
                    className="text-xs fill-muted-foreground"
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    className="text-xs fill-muted-foreground"
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="applications"
                    stroke="hsl(225, 73%, 57%)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorApplications)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="card-hover">
            <CardHeader>
              <CardTitle>Recent Applications</CardTitle>
              <CardDescription>Latest candidates for your positions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockApplications.slice(0, 4).map((application) => (
                <div
                  key={application.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="font-medium">{application.studentName}</p>
                    <p className="text-sm text-muted-foreground">
                      {application.internshipTitle}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {new Date(application.appliedAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <CardTitle>Your Internship Posts</CardTitle>
              <CardDescription>Overview of your job listings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {companyInternships.map((internship) => (
                <div
                  key={internship.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="font-medium">{internship.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {internship.slotsAvailable} / {internship.slots} slots available
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-medium ${
                      internship.published
                        ? 'bg-success/10 text-success'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {internship.published ? 'Active' : 'Draft'}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
