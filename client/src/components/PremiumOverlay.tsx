import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lock, Play } from "lucide-react";

interface PremiumOverlayProps {
  courtName: string;
  onUpgrade?: () => void;
}

export function PremiumOverlay({ courtName, onUpgrade }: PremiumOverlayProps) {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const handleUpgrade = () => {
    if (onUpgrade) {
      onUpgrade();
    } else {
      handleLogin();
    }
  };

  return (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <Card className="max-w-md mx-4 p-8 text-center bg-background/95 backdrop-blur border-orange-500/20">
        <div className="flex items-center justify-center mb-6">
          <div className="relative">
            <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-orange-500" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
              <Play className="w-3 h-3 text-white fill-white" />
            </div>
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-2 text-foreground">
          Live Cam is a Premium Feature
        </h3>
        
        <p className="text-muted-foreground mb-6">
          View live camera feeds from {courtName} and thousands of other basketball courts worldwide.
        </p>
        
        <div className="space-y-3">
          <Button 
            onClick={handleUpgrade}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold"
            data-testid="button-upgrade"
          >
            Log In to Watch
          </Button>
          
          <p className="text-xs text-muted-foreground">
            Free signup • Access all court cams
          </p>
        </div>
      </Card>
    </div>
  );
}