import { Link } from "wouter";
import { MapPin, Sun, Moon, Users, Eye } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FavoriteButton } from "./FavoriteButton";
import { BusyMeter } from "./BusyMeter";
import { MiniMap } from "./MiniMap";
import type { Court, BusyLevel } from "@shared/schema";

// Fallback images for development
import veniceBeachImg from "@assets/generated_images/Venice_Beach_basketball_court_b5b9ad56.png";
import nycImg from "@assets/generated_images/NYC_streetball_court_a0d585cb.png";
import sfImg from "@assets/generated_images/San_Francisco_basketball_court_13ad4d4d.png";
import sdImg from "@assets/generated_images/San_Diego_park_basketball_court_48a1a616.png";

interface CourtCardProps {
  court: Court;
  busyLevel?: BusyLevel;
  lastUpdated?: string;
  onVote?: (courtId: number, level: BusyLevel) => void;
  showBusyMeter?: boolean;
}

// Fallback image function for development
const getFallbackImage = (courtId: number) => {
  const images = [veniceBeachImg, nycImg, sfImg, sdImg];
  return images[(courtId - 1) % images.length];
};

export function CourtCard({ 
  court, 
  busyLevel, 
  lastUpdated,
  onVote,
  showBusyMeter = false 
}: CourtCardProps) {
  // Use real image from court data, fallback to generated images
  const courtImage = court.image_url || getFallbackImage(court.id);
  const currentBusyLevel = busyLevel || 'low';
  const currentLastUpdated = lastUpdated || '10 min ago';

  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`card-court-${court.id}`}>
      <CardHeader className="p-0">
        <div className="relative">
          <img 
            src={courtImage} 
            alt={`${court.name} basketball court`}
            className="w-full h-48 object-cover rounded-t-lg"
            data-testid={`img-court-${court.id}`}
          />
          {court.image_attribution && (
            <div className="absolute bottom-1 right-1 text-xs text-white bg-black bg-opacity-50 px-1 rounded">
              {court.image_attribution}
            </div>
          )}
          <div className="absolute top-3 right-3">
            <FavoriteButton courtId={court.id} courtName={court.name} />
          </div>
          {/* Quick busy indicator */}
          <div className="absolute bottom-3 left-3">
            <Badge 
              variant="secondary" 
              className={`${currentBusyLevel === 'low' ? 'bg-busy-low' : 
                         currentBusyLevel === 'medium' ? 'bg-busy-medium' : 'bg-busy-high'} 
                         text-white border-0 text-xs font-display font-bold tracking-wide`}
            >
              {currentBusyLevel === 'low' ? 'DEAD' : currentBusyLevel === 'medium' ? 'POPPIN\'' : 'PACKED'}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-display font-bold text-lg text-foreground tracking-wide">{court.name.toUpperCase()}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{court.neighborhood}, {court.state}</span>
            </div>
          </div>

          {/* Court details */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{court.hoops} hoops</span>
            </div>
            <div className="flex items-center gap-1">
              {court.lights ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{court.lights ? 'Lights' : 'No lights'}</span>
            </div>
            <Badge variant="outline" className="text-xs">
              {court.surface}
            </Badge>
          </div>

          {/* Mini Map */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-foreground">Location</h4>
            <MiniMap lat={court.lat} lng={court.lng} courtId={court.id} />
          </div>

          {/* Busy meter */}
          {showBusyMeter && onVote && (
            <BusyMeter
              courtId={court.id}
              currentLevel={currentBusyLevel}
              lastUpdated={currentLastUpdated}
              onVote={onVote}
            />
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button 
          asChild 
          className="flex-1"
          data-testid={`button-view-court-${court.id}`}
        >
          <Link href={`/court/${court.id}`}>
            <Eye className="w-4 h-4 mr-2" />
            View Live
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}