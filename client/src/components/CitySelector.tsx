import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin } from "lucide-react";
import type { City } from "@shared/schema";

interface CitySelectorProps {
  cities: City[];
  isLoading?: boolean;
  onCityChange?: (citySlug: string) => void;
}

export function CitySelector({ cities, isLoading = false, onCityChange }: CitySelectorProps) {
  const [, setLocation] = useLocation();
  const [selectedCity, setSelectedCity] = useState("");

  const handleCitySelect = (citySlug: string) => {
    console.log('City selected:', citySlug);
    setSelectedCity(citySlug);
    setLocation(`/city/${citySlug}`);
    onCityChange?.(citySlug);
  };

  return (
    <Select value={selectedCity} onValueChange={handleCitySelect}>
      <SelectTrigger 
        className="w-[200px]" 
        data-testid="button-city-selector"
        disabled={isLoading}
      >
        <MapPin className="w-4 h-4 text-muted-foreground" />
        <SelectValue placeholder={isLoading ? "Loading cities..." : "Choose city"} />
      </SelectTrigger>
      <SelectContent>
        {cities.map((city) => (
          <SelectItem 
            key={city.slug} 
            value={city.slug}
            data-testid={`option-city-${city.slug}`}
          >
            {city.name}, {city.state}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}