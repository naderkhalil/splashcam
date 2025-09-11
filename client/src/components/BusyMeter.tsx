import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, TrendingUp, Clock } from "lucide-react";
import type { BusyLevel } from "@shared/schema";

interface BusyMeterProps {
  courtId: number;
  currentLevel: BusyLevel;
  lastUpdated: string;
  onVote?: (courtId: number, level: BusyLevel) => void;
}

const busyConfig = {
  low: {
    color: "bg-busy-low",
    textColor: "text-green-400",
    label: "DEAD",
    description: "Empty court, come ball!",
    icon: Users,
  },
  medium: {
    color: "bg-busy-medium", 
    textColor: "text-amber-400",
    label: "POPPIN'",
    description: "Good runs happening",
    icon: TrendingUp,
  },
  high: {
    color: "bg-busy-high",
    textColor: "text-red-400", 
    label: "PACKED",
    description: "Next game or wait",
    icon: Clock,
  },
};

export function BusyMeter({ courtId, currentLevel, lastUpdated, onVote }: BusyMeterProps) {
  const [userVote, setUserVote] = useState<BusyLevel | null>(null);
  const config = busyConfig[currentLevel];
  const Icon = config.icon;

  const handleVote = (level: BusyLevel) => {
    console.log('Vote submitted:', { courtId, level });
    setUserVote(level);
    onVote?.(courtId, level);
  };

  return (
    <div className="bg-card rounded-lg p-4 border border-card-border">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon className={`w-5 h-5 ${config.textColor}`} />
          <h3 className="font-display font-bold text-foreground tracking-wide">COURT STATUS</h3>
        </div>
        <Badge 
          variant="secondary" 
          className={`${config.color} text-white border-0`}
          data-testid={`badge-busy-${currentLevel}`}
        >
          {config.label}
        </Badge>
      </div>

      <div className="mb-4">
        <p className="text-sm text-muted-foreground">{config.description}</p>
        <p className="text-xs text-muted-foreground mt-1">
          Last updated {lastUpdated}
        </p>
      </div>

      {/* Visual Bar */}
      <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
        <div 
          className={`h-full ${config.color} transition-all duration-500`}
          style={{ 
            width: currentLevel === 'low' ? '30%' : 
                   currentLevel === 'medium' ? '65%' : '95%' 
          }}
        />
      </div>

      {/* Vote Buttons */}
      <div className="space-y-2">
        <p className="text-sm font-display font-semibold text-foreground tracking-wide">HOW'S THE COURT RIGHT NOW?</p>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={userVote === 'low' ? 'default' : 'outline'}
            onClick={() => handleVote('low')}
            className="flex-1 text-xs"
            data-testid="button-vote-low"
          >
            DEAD
          </Button>
          <Button
            size="sm" 
            variant={userVote === 'medium' ? 'default' : 'outline'}
            onClick={() => handleVote('medium')}
            className="flex-1 text-xs font-semibold"
            data-testid="button-vote-medium"
          >
            POPPIN'
          </Button>
          <Button
            size="sm"
            variant={userVote === 'high' ? 'default' : 'outline'} 
            onClick={() => handleVote('high')}
            className="flex-1 text-xs font-semibold"
            data-testid="button-vote-high"
          >
            PACKED
          </Button>
        </div>
      </div>
    </div>
  );
}