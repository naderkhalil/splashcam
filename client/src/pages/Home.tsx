import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CitySelector } from "@/components/CitySelector";
import { MapPin, Camera, Users, Zap } from "lucide-react";

//todo: remove mock functionality
const mockCities = [
  { slug: "san-diego", name: "San Diego", state: "CA" },
  { slug: "los-angeles", name: "Los Angeles", state: "CA" }, 
  { slug: "san-francisco", name: "San Francisco", state: "CA" },
  { slug: "new-york", name: "New York", state: "NY" },
];

const mockStats = {
  "los-angeles": { courts: 4, live: 3 },
  "new-york": { courts: 4, live: 4 },
  "san-francisco": { courts: 4, live: 2 },
  "san-diego": { courts: 4, live: 3 },
};

export default function Home() {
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
            <CitySelector cities={mockCities} />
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
            {mockCities.map((city) => {
              const stats = mockStats[city.slug as keyof typeof mockStats];
              return (
                <Card key={city.slug} className="hover-elevate transition-all duration-200">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{city.name}</span>
                      <div className="flex items-center gap-1 text-sm text-primary">
                        <Zap className="w-4 h-4" />
                        <span>{stats.live}</span>
                      </div>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{city.state}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-sm text-muted-foreground">
                        {stats.courts} courts • {stats.live} live cams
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
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}