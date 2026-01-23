import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Settings, Save, Shield, Bell, Database } from 'lucide-react';
import { mockSystemSettings } from '@/data/mockData';
import { toast } from 'sonner';

export default function SystemSettings() {
  const [maxApplicationLimit, setMaxApplicationLimit] = useState(mockSystemSettings.maxApplicationLimit);
  const [internshipDurationDefault, setInternshipDurationDefault] = useState(
    mockSystemSettings.internshipDurationDefault
  );
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoVerifyCompanies, setAutoVerifyCompanies] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const handleSave = () => {
    toast.success('System settings saved successfully');
  };

  return (
    <DashboardLayout title="System Rules" subtitle="Configure system-wide settings">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Application Rules */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Application Rules
            </CardTitle>
            <CardDescription>Configure limits and defaults for the internship system</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="maxApplications">Max Application Limit</Label>
                <Input
                  id="maxApplications"
                  type="number"
                  min={1}
                  max={10}
                  value={maxApplicationLimit}
                  onChange={(e) => setMaxApplicationLimit(parseInt(e.target.value) || 1)}
                />
                <p className="text-sm text-muted-foreground">
                  Maximum active applications per student
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="durationDefault">Internship Duration Default (months)</Label>
                <Input
                  id="durationDefault"
                  type="number"
                  min={1}
                  max={12}
                  value={internshipDurationDefault}
                  onChange={(e) => setInternshipDurationDefault(parseInt(e.target.value) || 1)}
                />
                <p className="text-sm text-muted-foreground">
                  Default duration for new internship posts
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>Configure system notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-muted-foreground">
                  Send email notifications for important events
                </p>
              </div>
              <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security & Verification
            </CardTitle>
            <CardDescription>Manage security and verification settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Auto-verify Companies</p>
                <p className="text-sm text-muted-foreground">
                  Automatically verify companies with valid business emails
                </p>
              </div>
              <Switch checked={autoVerifyCompanies} onCheckedChange={setAutoVerifyCompanies} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-warning">Maintenance Mode</p>
                <p className="text-sm text-muted-foreground">
                  Temporarily disable the platform for maintenance
                </p>
              </div>
              <Switch checked={maintenanceMode} onCheckedChange={setMaintenanceMode} />
            </div>
          </CardContent>
        </Card>

        {/* Database Info */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              System Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="text-sm text-muted-foreground">Database Status</p>
                <p className="font-medium text-success">Connected</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="text-sm text-muted-foreground">Last Backup</p>
                <p className="font-medium">2 hours ago</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="text-sm text-muted-foreground">System Version</p>
                <p className="font-medium">v2.1.0</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="text-sm text-muted-foreground">Uptime</p>
                <p className="font-medium">99.9%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button size="lg" className="gap-2" onClick={handleSave}>
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
