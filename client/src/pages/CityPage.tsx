import { useState } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CourtCard } from "@/components/CourtCard";
import { ArrowLeft, MapPin, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem, 
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api, queryKeys } from "@/lib/api";
import type { Court, City, BusyLevel } from "@shared/schema";

export default function CityPage() {
  const params = useParams();
  const citySlug = params.citySlug as string;
  const [filter, setFilter] = useState("all");
  
  const { data: city, isLoading: cityLoading, error: cityError } = useQuery({
    queryKey: queryKeys.city(citySlug),
    queryFn: () => api.cities.getBySlug(citySlug),
    enabled: !!citySlug,
  });
  
  const { data: cityCourts = [], isLoading: courtsLoading } = useQuery({
    queryKey: queryKeys.cityCourts(citySlug),
    queryFn: () => api.cities.getCourts(citySlug),
    enabled: !!citySlug,
  });

  const filteredCourts = cityCourts.filter(court => {
    if (filter === "all") return true;
    if (filter === "lights") return court.lights;
    if (filter === "many-hoops") return court.hoops >= 4;
    return true;
  });

  if (cityLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading city...</p>
        </div>
      </div>
    );
  }
  
  if (cityError || !city) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">City not found</h1>
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleVote = (courtId: number, level: BusyLevel) => {
    console.log('Vote submitted:', { courtId, level, city: city.name });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted/30 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button 
              variant="ghost" 
              size="sm" 
              asChild
              data-testid="button-back-home"
            >
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-6 h-6 text-primary" />
                <h1 className="text-3xl font-display font-black text-foreground tracking-tight">
                  {city.name.toUpperCase()}
                </h1>
                <Badge variant="outline">{city.state}</Badge>
              </div>
              <p className="text-lg text-muted-foreground">
                {cityCourts.length} basketball courts
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Courts</SelectItem>
                    <SelectItem value="lights">Has Lights</SelectItem>
                    <SelectItem value="many-hoops">4+ Hoops</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Courts Grid */}
      <div className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {courtsLoading ? (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-card border border-card-border rounded-lg p-4 animate-pulse">
                  <div className="h-48 bg-muted rounded-lg mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                    <div className="h-4 bg-muted rounded w-full"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredCourts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">No courts match your filter.</p>
              <Button 
                variant="outline" 
                onClick={() => setFilter("all")}
                className="mt-4"
              >
                Show All Courts
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCourts.map((court) => (
                <CourtCard
                  key={court.id}
                  court={court}
                  busyLevel={court.busyLevel}
                  lastUpdated={new Date(court.lastUpdated).toLocaleString()}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}