import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Check, UserPlus, Calendar, FileText, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const notifications = [
  {
    id: '1',
    type: 'application',
    title: 'New Application Received',
    message: 'Sarah Williams applied for Data Science Intern position',
    time: '5 minutes ago',
    read: false,
    icon: UserPlus,
  },
  {
    id: '2',
    type: 'interview',
    title: 'Interview Accepted',
    message: 'Alex Johnson accepted the interview invitation for Frontend Developer Intern',
    time: '1 hour ago',
    read: false,
    icon: Calendar,
  },
  {
    id: '3',
    type: 'application',
    title: 'New Application Received',
    message: 'Mike Chen applied for Frontend Developer Intern position',
    time: '3 hours ago',
    read: true,
    icon: UserPlus,
  },
  {
    id: '4',
    type: 'system',
    title: 'Job Post Expiring Soon',
    message: 'Your "Backend Developer Intern" posting will expire in 7 days',
    time: '1 day ago',
    read: true,
    icon: FileText,
  },
  {
    id: '5',
    type: 'system',
    title: 'Profile Update Reminder',
    message: 'Complete your company profile to attract more candidates',
    time: '2 days ago',
    read: true,
    icon: Settings,
  },
];

const typeColors: Record<string, string> = {
  application: 'bg-success/10 text-success',
  interview: 'bg-primary/10 text-primary',
  system: 'bg-muted text-muted-foreground',
};

export default function CompanyNotifications() {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <DashboardLayout title="Notifications" subtitle="Stay updated on your internship activities">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            <span className="text-sm text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
            </span>
          </div>
          <Button variant="ghost" size="sm" className="gap-2">
            <Check className="h-4 w-4" />
            Mark all as read
          </Button>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((notification, index) => {
            const Icon = notification.icon;
            return (
              <Card
                key={notification.id}
                className={cn(
                  'animate-fade-in transition-all hover:shadow-md',
                  !notification.read && 'border-l-4 border-l-primary bg-primary/5'
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="flex items-start gap-4 p-4">
                  <div className={cn('rounded-full p-2', typeColors[notification.type])}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium">{notification.title}</p>
                      {!notification.read && (
                        <Badge className="bg-primary text-primary-foreground text-xs">New</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
