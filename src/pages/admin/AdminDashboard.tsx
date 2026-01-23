import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/ui/stat-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building2, Briefcase, TrendingUp, Activity } from 'lucide-react';
import { mockStudents, mockCompanies, mockInternships } from '@/data/mockData';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const monthlyData = [
  { month: 'Jan', students: 45, companies: 12 },
  { month: 'Feb', students: 52, companies: 15 },
  { month: 'Mar', students: 78, companies: 18 },
  { month: 'Apr', students: 95, companies: 22 },
  { month: 'May', students: 120, companies: 28 },
  { month: 'Jun', students: 145, companies: 35 },
];

const internshipsByType = [
  { name: 'Full-time', value: 45, color: 'hsl(225, 73%, 57%)' },
  { name: 'Part-time', value: 25, color: 'hsl(174, 72%, 40%)' },
  { name: 'Remote', value: 20, color: 'hsl(38, 92%, 50%)' },
  { name: 'Hybrid', value: 10, color: 'hsl(280, 65%, 60%)' },
];

export default function AdminDashboard() {
  const totalStudents = mockStudents.length;
  const verifiedCompanies = mockCompanies.filter((c) => c.verified).length;
  const activeInternships = mockInternships.filter((i) => i.published).length;

  return (
    <DashboardLayout title="Admin Overview" subtitle="System-wide analytics and management">
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 stagger-children">
          <StatCard
            title="Total Students"
            value={totalStudents}
            subtitle="Registered users"
            icon={Users}
            trend={{ value: 12, isPositive: true }}
            variant="primary"
          />
          <StatCard
            title="Verified Companies"
            value={verifiedCompanies}
            subtitle={`${mockCompanies.length - verifiedCompanies} pending`}
            icon={Building2}
            variant="success"
          />
          <StatCard
            title="Active Internships"
            value={activeInternships}
            subtitle="Currently live"
            icon={Briefcase}
            variant="info"
          />
          <StatCard
            title="Placement Rate"
            value="78%"
            subtitle="This semester"
            icon={TrendingUp}
            trend={{ value: 5, isPositive: true }}
            variant="warning"
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Growth Chart */}
          <Card className="card-hover">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Platform Growth
              </CardTitle>
              <CardDescription>New registrations over the past 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis
                      dataKey="month"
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
                    <Bar dataKey="students" fill="hsl(225, 73%, 57%)" radius={[4, 4, 0, 0]} name="Students" />
                    <Bar dataKey="companies" fill="hsl(174, 72%, 40%)" radius={[4, 4, 0, 0]} name="Companies" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Internship Types Pie Chart */}
          <Card className="card-hover">
            <CardHeader>
              <CardTitle>Internships by Type</CardTitle>
              <CardDescription>Distribution of employment types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={internshipsByType}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={4}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {internshipsByType.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-4">
                {internshipsByType.map((type) => (
                  <div key={type.name} className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: type.color }} />
                    <span className="text-sm text-muted-foreground">{type.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle>Recent System Activity</CardTitle>
            <CardDescription>Latest actions across the platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: 'New student registration', user: 'Emily Davis', time: '2 minutes ago' },
                { action: 'Company verified', user: 'DataFlow Systems', time: '15 minutes ago' },
                { action: 'New internship posted', user: 'TechCorp Inc.', time: '1 hour ago' },
                { action: 'Application submitted', user: 'Sarah Williams', time: '2 hours ago' },
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.user}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
