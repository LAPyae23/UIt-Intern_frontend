import { useState } from 'react';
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
import { Search, MapPin, Clock, Users, Briefcase, Building2 } from 'lucide-react';
import { mockInternships, mockApplications } from '@/data/mockData';
import { toast } from 'sonner';

const employmentTypeColors: Record<string, string> = {
  'full-time': 'bg-success/10 text-success border-success/20',
  'part-time': 'bg-info/10 text-info border-info/20',
  remote: 'bg-primary/10 text-primary border-primary/20',
  hybrid: 'bg-warning/10 text-warning border-warning/20',
};

export default function BrowseInternships() {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [majorFilter, setMajorFilter] = useState('all');

  const activeApplications = mockApplications.filter((a) => a.studentId === '1');
  const hasReachedLimit = activeApplications.length >= 3;
  const appliedInternshipIds = activeApplications.map((a) => a.internshipId);

  const filteredInternships = mockInternships.filter((internship) => {
    const matchesSearch =
      internship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      internship.companyName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation =
      locationFilter === 'all' ||
      internship.location.toLowerCase().includes(locationFilter.toLowerCase());
    return matchesSearch && matchesLocation && internship.published;
  });

  const handleApply = (internshipId: string, internshipTitle: string) => {
    if (hasReachedLimit) {
      toast.error('You have reached the maximum of 3 active applications');
      return;
    }
    if (appliedInternshipIds.includes(internshipId)) {
      toast.info('You have already applied to this internship');
      return;
    }
    toast.success(`Application submitted for ${internshipTitle}`);
  };

  const locations = [...new Set(mockInternships.map((i) => i.location))];

  return (
    <DashboardLayout title="Browse Internships" subtitle="Discover your next opportunity">
      <div className="space-y-6">
        {/* Search and Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search internships or companies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location.toLowerCase()}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={majorFilter} onValueChange={setMajorFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <Briefcase className="mr-2 h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Major" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Majors</SelectItem>
                  <SelectItem value="cs">Computer Science</SelectItem>
                  <SelectItem value="ds">Data Science</SelectItem>
                  <SelectItem value="se">Software Engineering</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredInternships.length} internships
          </p>
          {hasReachedLimit && (
            <Badge variant="outline" className="border-warning text-warning">
              Application limit reached (3/3)
            </Badge>
          )}
        </div>

        {/* Internship Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredInternships.map((internship, index) => {
            const isApplied = appliedInternshipIds.includes(internship.id);
            const isDisabled = hasReachedLimit || isApplied;

            return (
              <Card
                key={internship.id}
                className="card-hover flex flex-col"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <Building2 className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold leading-tight">{internship.title}</h3>
                        <p className="text-sm text-muted-foreground">{internship.companyName}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-4 pb-3">
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {internship.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="gap-1">
                      <MapPin className="h-3 w-3" />
                      {internship.location}
                    </Badge>
                    <Badge className={employmentTypeColors[internship.employmentType]}>
                      {internship.employmentType}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {internship.slotsAvailable} slots
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {new Date(internship.startDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </CardContent>
                <CardFooter className="pt-3">
                  <Button
                    className="w-full"
                    disabled={isDisabled}
                    variant={isApplied ? 'secondary' : 'default'}
                    onClick={() => handleApply(internship.id, internship.title)}
                  >
                    {isApplied ? 'Already Applied' : hasReachedLimit ? 'Limit Reached' : 'Apply Now'}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {filteredInternships.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Briefcase className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <h3 className="text-lg font-medium">No internships found</h3>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
