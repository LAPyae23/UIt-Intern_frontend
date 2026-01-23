import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, MessageCircle, Building2 } from 'lucide-react';
import { mockSeniorExperiences } from '@/data/mockData';
import { toast } from 'sonner';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating ? 'fill-warning text-warning' : 'text-muted-foreground/30'
          }`}
        />
      ))}
    </div>
  );
}

export default function SeniorExperiences() {
  const handleChat = (seniorName: string) => {
    toast.info(`Chat request sent to ${seniorName}`);
  };

  return (
    <DashboardLayout title="Senior Experiences" subtitle="Learn from those who've been there">
      <div className="space-y-6">
        {/* Header */}
        <div className="rounded-xl bg-gradient-to-r from-primary to-primary/80 p-6 text-primary-foreground">
          <h2 className="text-xl font-semibold">Real Stories, Real Advice</h2>
          <p className="mt-1 text-primary-foreground/80">
            Read reviews from seniors who completed internships and get insights for your journey
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mockSeniorExperiences.map((experience, index) => (
            <Card
              key={experience.id}
              className="card-hover flex flex-col animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={experience.avatar} alt={experience.seniorName} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {experience.seniorName.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold">{experience.seniorName}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building2 className="h-3 w-3" />
                      {experience.companyName}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 pb-3">
                <div className="mb-3">
                  <StarRating rating={experience.rating} />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  "{experience.reviewBody}"
                </p>
              </CardContent>
              <CardFooter className="flex items-center justify-between border-t pt-4">
                <span className="text-xs text-muted-foreground">
                  {new Date(experience.createdAt).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => handleChat(experience.seniorName)}
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat with Senior
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
