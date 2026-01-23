import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { GraduationCap, Mail, Phone, FileText, Send, X, User } from 'lucide-react';
import { mockApplications } from '@/data/mockData';
import { Application } from '@/types';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

type KanbanColumn = 'new' | 'review' | 'interview' | 'hired' | 'rejected';

const columns: { id: KanbanColumn; title: string; color: string }[] = [
  { id: 'new', title: 'New Applications', color: 'bg-info/10 text-info border-info/30' },
  { id: 'review', title: 'Under Review', color: 'bg-warning/10 text-warning border-warning/30' },
  { id: 'interview', title: 'Interview Sent', color: 'bg-primary/10 text-primary border-primary/30' },
  { id: 'hired', title: 'Hired', color: 'bg-success/10 text-success border-success/30' },
  { id: 'rejected', title: 'Rejected', color: 'bg-destructive/10 text-destructive border-destructive/30' },
];

export default function ManageApplications() {
  const [applications, setApplications] = useState<Application[]>(mockApplications);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getApplicationsByColumn = (columnId: KanbanColumn) =>
    applications.filter((app) => app.kanbanColumn === columnId);

  const moveApplication = (applicationId: string, newColumn: KanbanColumn) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId ? { ...app, kanbanColumn: newColumn } : app
      )
    );

    const columnName = columns.find((c) => c.id === newColumn)?.title;
    toast.success(`Application moved to ${columnName}`);
    setIsModalOpen(false);
  };

  const handleCardClick = (application: Application) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  return (
    <DashboardLayout title="Manage Applications" subtitle="Review and process candidate applications">
      <div className="space-y-6">
        {/* Kanban Board */}
        <div className="grid gap-4 lg:grid-cols-5">
          {columns.map((column) => (
            <div key={column.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{column.title}</h3>
                <Badge variant="secondary" className="text-xs">
                  {getApplicationsByColumn(column.id).length}
                </Badge>
              </div>
              <div className="space-y-3 rounded-lg bg-muted/30 p-3 min-h-[500px]">
                {getApplicationsByColumn(column.id).map((application) => (
                  <Card
                    key={application.id}
                    className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5"
                    onClick={() => handleCardClick(application)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${application.studentName}`}
                          />
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {application.studentName.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{application.studentName}</p>
                          <p className="text-sm text-muted-foreground truncate">
                            {application.studentMajor}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        <Badge variant="outline" className="text-xs">
                          GPA: {application.studentGpa}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          Year {application.studentYear}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {getApplicationsByColumn(column.id).length === 0 && (
                  <div className="flex h-24 items-center justify-center rounded-lg border-2 border-dashed text-sm text-muted-foreground">
                    No applications
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Application Detail Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-lg">
            {selectedApplication && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedApplication.studentName}`}
                      />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {selectedApplication.studentName.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <span>{selectedApplication.studentName}</span>
                      <p className="text-sm font-normal text-muted-foreground">
                        Applied for {selectedApplication.internshipTitle}
                      </p>
                    </div>
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-4 py-4">
                  {/* Student Info */}
                  <div className="grid gap-3">
                    <div className="flex items-center gap-3 text-sm">
                      <GraduationCap className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedApplication.studentMajor} - Year {selectedApplication.studentYear}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>GPA: {selectedApplication.studentGpa}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>student@university.edu</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>+1 234 567 8900</span>
                    </div>
                  </div>

                  {/* Resume Link */}
                  <Button variant="outline" className="w-full gap-2">
                    <FileText className="h-4 w-4" />
                    View Resume
                  </Button>

                  {/* Current Status */}
                  <div className="rounded-lg bg-muted/50 p-3">
                    <p className="text-sm text-muted-foreground">Current Status</p>
                    <Badge
                      className={cn(
                        'mt-1',
                        columns.find((c) => c.id === selectedApplication.kanbanColumn)?.color
                      )}
                    >
                      {columns.find((c) => c.id === selectedApplication.kanbanColumn)?.title}
                    </Badge>
                  </div>
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                  {selectedApplication.kanbanColumn !== 'rejected' && (
                    <Button
                      variant="outline"
                      className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => moveApplication(selectedApplication.id, 'rejected')}
                    >
                      <X className="mr-2 h-4 w-4" />
                      Reject
                    </Button>
                  )}
                  {selectedApplication.kanbanColumn !== 'interview' &&
                    selectedApplication.kanbanColumn !== 'hired' &&
                    selectedApplication.kanbanColumn !== 'rejected' && (
                      <Button onClick={() => moveApplication(selectedApplication.id, 'interview')}>
                        <Send className="mr-2 h-4 w-4" />
                        Send Interview Invite
                      </Button>
                    )}
                  {selectedApplication.kanbanColumn === 'interview' && (
                    <Button
                      className="bg-success hover:bg-success/90"
                      onClick={() => moveApplication(selectedApplication.id, 'hired')}
                    >
                      Hire Candidate
                    </Button>
                  )}
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
