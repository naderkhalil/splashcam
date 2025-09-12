import { useState } from "react";
import { Play, Volume2, VolumeX, Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { PremiumOverlay } from "./PremiumOverlay";

interface VideoPlayerProps {
  courtName: string;
  videoUrl?: string; // YouTube URL - for MVP always placeholder
  isLive?: boolean;
}

export function VideoPlayer({ 
  courtName, 
  videoUrl = "https://www.youtube.com/watch?v=pojqw4u8TZk", // Default placeholder from PRD
  isLive = true 
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const { isAuthenticated, isLoading } = useAuth();

  // Extract YouTube video ID from URL
  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return match ? match[1] : null;
  };

  const videoId = getYouTubeId(videoUrl);
  const embedUrl = videoId 
    ? `https://www.youtube.com/embed/${videoId}?autoplay=${isPlaying ? 1 : 0}&mute=${isMuted ? 1 : 0}&rel=0&modestbranding=1`
    : null;

  const handlePlay = () => {
    // Don't allow video play if not authenticated
    if (!isAuthenticated) {
      return; // Premium overlay will handle this
    }
    console.log('Play button clicked for:', courtName);
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    console.log('Mute toggled for:', courtName);
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    console.log('Fullscreen requested for:', courtName);
  };

  if (!embedUrl) {
    return (
      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
        <p className="text-muted-foreground">Video unavailable</p>
      </div>
    );
  }

  return (
    <div className="relative group">
      {/* Premium overlay for unauthenticated users */}
      {!isLoading && !isAuthenticated && (
        <PremiumOverlay courtName={courtName} />
      )}

      {/* Live indicator */}
      {isLive && (
        <div className="absolute top-4 left-4 z-20">
          <div className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            LIVE
          </div>
        </div>
      )}

      {/* Video container */}
      <div className="aspect-video bg-black rounded-lg overflow-hidden">
        {isPlaying ? (
          <iframe
            src={embedUrl}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={`Live view of ${courtName}`}
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center relative">
            <Button
              size="lg"
              className="rounded-full w-16 h-16"
              onClick={handlePlay}
              data-testid={`button-play-${courtName.replace(/\s+/g, '-').toLowerCase()}`}
            >
              <Play className="w-6 h-6 ml-1" />
            </Button>
            {/* Placeholder thumbnail */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/40 -z-10" />
          </div>
        )}
      </div>

      {/* Controls overlay */}
      <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          size="icon"
          variant="secondary"
          onClick={toggleMute}
          className="bg-black/50 hover:bg-black/70 text-white border-0"
          data-testid="button-mute"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </Button>
        <Button
          size="icon" 
          variant="secondary"
          onClick={handleFullscreen}
          className="bg-black/50 hover:bg-black/70 text-white border-0"
          data-testid="button-fullscreen"
        >
          <Maximize className="w-4 h-4" />
        </Button>
      </div>

      {/* Court name overlay */}
      <div className="absolute bottom-4 left-4">
        <h3 className="text-white font-semibold text-lg drop-shadow-lg">
          {courtName}
        </h3>
      </div>
    </div>
  );
}