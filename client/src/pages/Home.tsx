import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CitySelector } from "@/components/CitySelector";
import { MapPin, Camera, Users, Zap } from "lucide-react";
import { api, queryKeys } from "@/lib/api";
import { useMemo } from "react";

export default function Home() {
  const { data: cities = [], isLoading: citiesLoading } = useQuery({
    queryKey: queryKeys.cities,
    queryFn: api.cities.getAll,
  });
  
  // Get court counts for each city in parallel
  const cityQueries = useQuery({
    queryKey: ['city-stats'],
    queryFn: async () => {
      const cityStats = await Promise.all(
        cities.map(async (city) => {
          const courts = await api.cities.getCourts(city.slug);
          return {
            ...city,
            courts: courts.length,
            activeCourts: courts.filter(court => court.busyLevel !== 'low').length
          };
        })
      );
      return cityStats;
    },
    enabled: cities.length > 0,
  });
  
  const cityStats = cityQueries.data || [];
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-primary/5 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-display font-black text-foreground tracking-tight">
              SPLASH CAM
            </h1>
            <p className="text-xl md:text-2xl text-primary font-display font-semibold tracking-wide">
              STREETBALL COURTS • LIVE VIEWS • REAL TIME
            </p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Browse courts in your city, watch live cams, and see how busy they are right now.
              Find your perfect pickup game.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <CitySelector cities={cities} isLoading={citiesLoading} />
            <Button size="lg" asChild data-testid="button-browse-all">
              <Link href="#cities">Browse All Cities</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-foreground mb-4 tracking-wide">
              EVERYTHING YOU NEED TO FIND YOUR NEXT GAME
            </h2>
            <p className="text-lg text-muted-foreground">
              Real-time court information at your fingertips
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Camera className="w-12 h-12 text-primary mx-auto mb-4" />
                <CardTitle>Live Views</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Watch real-time camera feeds of basketball courts to see the action before you arrive.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <CardTitle>Busy Meter</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  See how crowded each court is right now with our community-driven busy meter system.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <CardTitle>Court Details</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get detailed information about surface type, lighting, number of hoops, and more.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* City Grid */}
      <div id="cities" className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-foreground mb-4 tracking-wide">
              AVAILABLE CITIES
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose a city to browse basketball courts
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {citiesLoading || cityQueries.isLoading ? (
              // Loading skeleton
              Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-6 bg-muted rounded mb-2"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="h-4 bg-muted rounded"></div>
                      <div className="h-10 bg-muted rounded"></div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              cityStats.map((city) => (
                <Card key={city.slug} className="hover-elevate transition-all duration-200">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="font-display font-bold tracking-wide">{city.name.toUpperCase()}</span>
                      <div className="flex items-center gap-1 text-sm text-primary">
                        <Zap className="w-4 h-4" />
                        <span>{city.activeCourts}</span>
                      </div>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{city.state}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-sm text-muted-foreground">
                        {city.courts} courts • {city.activeCourts} active
                      </div>
                      <Button 
                        asChild 
                        className="w-full"
                        data-testid={`button-city-${city.slug}`}
                      >
                        <Link href={`/city/${city.slug}`}>
                          View Courts
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}