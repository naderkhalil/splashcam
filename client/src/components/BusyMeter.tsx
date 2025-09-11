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
    textColor: "text-green-700 dark:text-green-300",
    label: "Empty",
    description: "Come play!",
    icon: Users,
  },
  medium: {
    color: "bg-busy-medium", 
    textColor: "text-amber-700 dark:text-amber-300",
    label: "Getting Busy",
    description: "Good energy",
    icon: TrendingUp,
  },
  high: {
    color: "bg-busy-high",
    textColor: "text-red-700 dark:text-red-300", 
    label: "Packed",
    description: "Wait or next court",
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
          <h3 className="font-semibold text-foreground">Court Activity</h3>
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
        <p className="text-sm font-medium text-foreground">How busy is it right now?</p>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={userVote === 'low' ? 'default' : 'outline'}
            onClick={() => handleVote('low')}
            className="flex-1 text-xs"
            data-testid="button-vote-low"
          >
            Empty
          </Button>
          <Button
            size="sm" 
            variant={userVote === 'medium' ? 'default' : 'outline'}
            onClick={() => handleVote('medium')}
            className="flex-1 text-xs"
            data-testid="button-vote-medium"
          >
            Getting Busy
          </Button>
          <Button
            size="sm"
            variant={userVote === 'high' ? 'default' : 'outline'} 
            onClick={() => handleVote('high')}
            className="flex-1 text-xs"
            data-testid="button-vote-high"
          >
            Packed
          </Button>
        </div>
      </div>
    </div>
  );
}