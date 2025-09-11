import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

interface FavoriteButtonProps {
  courtId: number;
  courtName: string;
  size?: "sm" | "default" | "lg" | "icon";
  variant?: "ghost" | "outline" | "default";
}

export function FavoriteButton({ 
  courtId, 
  courtName, 
  size = "icon", 
  variant = "ghost" 
}: FavoriteButtonProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('splash-cam-favorites') || '[]');
    setIsFavorited(favorites.includes(courtId));
  }, [courtId]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('splash-cam-favorites') || '[]');
    let newFavorites;
    
    if (isFavorited) {
      newFavorites = favorites.filter((id: number) => id !== courtId);
      console.log('Removed from favorites:', courtName);
    } else {
      newFavorites = [...favorites, courtId];
      console.log('Added to favorites:', courtName);
    }
    
    localStorage.setItem('splash-cam-favorites', JSON.stringify(newFavorites));
    setIsFavorited(!isFavorited);
  };

  return (
    <Button
      size={size}
      variant={variant}
      onClick={toggleFavorite}
      className={`transition-colors ${isFavorited ? 'text-red-500 hover:text-red-600' : 'text-muted-foreground hover:text-foreground'}`}
      data-testid={`button-favorite-${courtId}`}
    >
      <Heart 
        className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} 
      />
      {size !== "icon" && (
        <span className="ml-1">
          {isFavorited ? "Favorited" : "Favorite"}
        </span>
      )}
    </Button>
  );
}