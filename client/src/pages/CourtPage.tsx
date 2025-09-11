import { useState } from "react";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VideoPlayer } from "@/components/VideoPlayer";
import { BusyMeter } from "@/components/BusyMeter";
import { FavoriteButton } from "@/components/FavoriteButton";
import { 
  ArrowLeft, MapPin, Sun, Moon, Users, Navigation, 
  Share2, Flag, Clock, Lightbulb, Home as HomeIcon 
} from "lucide-react";
import type { Court, BusyLevel } from "@shared/schema";

//todo: remove mock functionality - data will come from API
const mockCourts: Record<string, Court> = {
  "1": { id: 1, city_slug: "los-angeles", name: "Venice Beach Courts", neighborhood: "Venice", state: "CA", lat: 33.985, lng: -118.473, surface: "asphalt", indoor: false, lights: true, hoops: 6 },
  "2": { id: 2, city_slug: "los-angeles", name: "Pan Pacific Park Courts", neighborhood: "Fairfax", state: "CA", lat: 34.072, lng: -118.351, surface: "asphalt", indoor: false, lights: true, hoops: 4 },
  "5": { id: 5, city_slug: "new-york", name: "The Cage (W 4th)", neighborhood: "Greenwich Village", state: "NY", lat: 40.731, lng: -74.001, surface: "asphalt", indoor: false, lights: true, hoops: 2 },
  "6": { id: 6, city_slug: "new-york", name: "Rucker Park", neighborhood: "Harlem", state: "NY", lat: 40.828, lng: -73.936, surface: "asphalt", indoor: false, lights: true, hoops: 4 },
};

export default function CourtPage() {
  const params = useParams();
  const courtId = params.courtId as string;
  const [busyLevel, setBusyLevel] = useState<BusyLevel>('medium');

  const court = mockCourts[courtId];

  if (!court) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Court not found</h1>
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleVote = (courtId: number, level: BusyLevel) => {
    console.log('Vote submitted:', { courtId, level });
    setBusyLevel(level);
  };

  const handleShare = () => {
    console.log('Share court:', court.name);
    if (navigator.share) {
      navigator.share({
        title: `${court.name} - Splash Cam`,
        text: `Check out the live view of ${court.name}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleReport = () => {
    console.log('Report issue for court:', court.name);
  };

  const handleDirections = () => {
    console.log('Get directions to:', court.name);
    const url = `https://maps.google.com?q=${court.lat},${court.lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted/30 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Button 
              variant="ghost" 
              size="sm" 
              asChild
              data-testid="button-back"
            >
              <Link href={`/city/${court.city_slug}`}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to {court.city_slug}
              </Link>
            </Button>

            <div className="flex items-center gap-2">
              <FavoriteButton 
                courtId={court.id} 
                courtName={court.name} 
                size="sm"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                data-testid="button-share"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleReport}
                data-testid="button-report"
              >
                <Flag className="w-4 h-4 mr-2" />
                Report
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-display font-black text-foreground tracking-tight">{court.name.toUpperCase()}</h1>
            <div className="flex items-center gap-2 text-lg text-muted-foreground">
              <MapPin className="w-5 h-5" />
              <span>{court.neighborhood}, {court.state}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Video Player - Takes up 2 columns on large screens */}
            <div className="lg:col-span-2">
              <VideoPlayer courtName={court.name} isLive={true} />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Busy Meter */}
              <BusyMeter
                courtId={court.id}
                currentLevel={busyLevel}
                lastUpdated="2 min ago"
                onVote={handleVote}
              />

              {/* Court Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <HomeIcon className="w-5 h-5" />
                    Court Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{court.hoops} Hoops</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {court.lights ? (
                        <Lightbulb className="w-4 h-4 text-yellow-500" />
                      ) : (
                        <Moon className="w-4 h-4 text-muted-foreground" />
                      )}
                      <span className="text-sm">
                        {court.lights ? 'Lights' : 'No Lights'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <HomeIcon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        {court.indoor ? 'Indoor' : 'Outdoor'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">24/7 Access</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Surface:</span>
                      <Badge variant="outline" className="capitalize">
                        {court.surface}
                      </Badge>
                    </div>
                  </div>

                  <Button 
                    onClick={handleDirections}
                    className="w-full"
                    data-testid="button-directions"
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Peak Hours:</span>
                    <span>6-9 PM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Avg Wait:</span>
                    <span>5-10 min</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Last Updated:</span>
                    <span>2 min ago</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}