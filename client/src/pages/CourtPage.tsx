import { useState } from "react";
import { Link, useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
import { api, queryKeys } from "@/lib/api";
import type { Court, BusyLevel } from "@shared/schema";

export default function CourtPage() {
  const params = useParams();
  const courtId = parseInt(params.courtId as string);
  const queryClient = useQueryClient();
  
  const { data: court, isLoading, error } = useQuery({
    queryKey: queryKeys.court(courtId),
    queryFn: () => api.courts.getById(courtId),
    enabled: !isNaN(courtId),
  });
  
  const voteMutation = useMutation({
    mutationFn: ({ courtId, busyLevel }: { courtId: number; busyLevel: BusyLevel }) => 
      api.courts.vote(courtId, busyLevel),
    onSuccess: () => {
      // Invalidate and refetch court data
      queryClient.invalidateQueries({ queryKey: queryKeys.court(courtId) });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading court details...</p>
        </div>
      </div>
    );
  }
  
  if (error || !court) {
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
    voteMutation.mutate({ courtId, busyLevel: level });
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
                currentLevel={court.busyLevel}
                lastUpdated={new Date(court.lastUpdated).toLocaleString()}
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
                    <span>{new Date(court.lastUpdated).toLocaleString()}</span>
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