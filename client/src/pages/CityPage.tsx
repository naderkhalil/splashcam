import { useState } from "react";
import { Link, useParams } from "wouter";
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
import type { Court, City, BusyLevel } from "@shared/schema";

//todo: remove mock functionality - data will come from API
const mockCities: Record<string, City> = {
  "los-angeles": { slug: "los-angeles", name: "Los Angeles", state: "CA" },
  "new-york": { slug: "new-york", name: "New York", state: "NY" },
  "san-francisco": { slug: "san-francisco", name: "San Francisco", state: "CA" },
  "san-diego": { slug: "san-diego", name: "San Diego", state: "CA" },
};

const mockCourts: Court[] = [
  { id: 1, city_slug: "los-angeles", name: "Venice Beach Courts", neighborhood: "Venice", state: "CA", lat: 33.985, lng: -118.473, surface: "asphalt", indoor: false, lights: true, hoops: 6 },
  { id: 2, city_slug: "los-angeles", name: "Pan Pacific Park Courts", neighborhood: "Fairfax", state: "CA", lat: 34.072, lng: -118.351, surface: "asphalt", indoor: false, lights: true, hoops: 4 },
  { id: 3, city_slug: "los-angeles", name: "Echo Park Courts", neighborhood: "Echo Park", state: "CA", lat: 34.078, lng: -118.260, surface: "asphalt", indoor: false, lights: false, hoops: 2 },
  { id: 4, city_slug: "los-angeles", name: "Runyon Canyon Courts", neighborhood: "Hollywood Hills", state: "CA", lat: 34.105, lng: -118.348, surface: "asphalt", indoor: false, lights: false, hoops: 2 },
  { id: 5, city_slug: "new-york", name: "The Cage (W 4th)", neighborhood: "Greenwich Village", state: "NY", lat: 40.731, lng: -74.001, surface: "asphalt", indoor: false, lights: true, hoops: 2 },
  { id: 6, city_slug: "new-york", name: "Rucker Park", neighborhood: "Harlem", state: "NY", lat: 40.828, lng: -73.936, surface: "asphalt", indoor: false, lights: true, hoops: 4 },
  { id: 7, city_slug: "new-york", name: "Tompkins Square Park Courts", neighborhood: "East Village", state: "NY", lat: 40.726, lng: -73.981, surface: "asphalt", indoor: false, lights: true, hoops: 4 },
  { id: 8, city_slug: "new-york", name: "Dyckman Park", neighborhood: "Inwood", state: "NY", lat: 40.867, lng: -73.922, surface: "asphalt", indoor: false, lights: true, hoops: 4 },
  { id: 9, city_slug: "san-francisco", name: "Hayes Valley Courts", neighborhood: "Hayes Valley", state: "CA", lat: 37.776, lng: -122.424, surface: "asphalt", indoor: false, lights: true, hoops: 2 },
  { id: 10, city_slug: "san-francisco", name: "Panhandle Courts", neighborhood: "Panhandle", state: "CA", lat: 37.772, lng: -122.445, surface: "asphalt", indoor: false, lights: false, hoops: 2 },
  { id: 11, city_slug: "san-francisco", name: "Joe DiMaggio Courts", neighborhood: "North Beach", state: "CA", lat: 37.803, lng: -122.414, surface: "asphalt", indoor: false, lights: true, hoops: 2 },
  { id: 12, city_slug: "san-francisco", name: "Mission 17th Street Courts", neighborhood: "Mission", state: "CA", lat: 37.763, lng: -122.421, surface: "asphalt", indoor: false, lights: true, hoops: 2 },
  { id: 13, city_slug: "san-diego", name: "La Jolla Rec Center", neighborhood: "La Jolla", state: "CA", lat: 32.847, lng: -117.273, surface: "asphalt", indoor: false, lights: true, hoops: 4 },
  { id: 14, city_slug: "san-diego", name: "Ocean Beach Rec Center", neighborhood: "Ocean Beach", state: "CA", lat: 32.749, lng: -117.251, surface: "asphalt", indoor: false, lights: true, hoops: 4 },
  { id: 15, city_slug: "san-diego", name: "Balboa Park Courts", neighborhood: "Balboa Park", state: "CA", lat: 32.731, lng: -117.146, surface: "asphalt", indoor: false, lights: true, hoops: 6 },
  { id: 16, city_slug: "san-diego", name: "North Park Rec Center", neighborhood: "North Park", state: "CA", lat: 32.745, lng: -117.129, surface: "asphalt", indoor: false, lights: false, hoops: 2 },
];

const mockBusyLevels: Record<number, BusyLevel> = {
  1: 'medium', 2: 'low', 3: 'high', 4: 'low', 5: 'high', 6: 'medium', 
  7: 'low', 8: 'medium', 9: 'low', 10: 'high', 11: 'medium', 12: 'low',
  13: 'medium', 14: 'low', 15: 'high', 16: 'low'
};

export default function CityPage() {
  const params = useParams();
  const citySlug = params.citySlug as string;
  const [filter, setFilter] = useState("all");

  const city = mockCities[citySlug];
  const cityCourts = mockCourts.filter(court => court.city_slug === citySlug);

  const filteredCourts = cityCourts.filter(court => {
    if (filter === "all") return true;
    if (filter === "lights") return court.lights;
    if (filter === "many-hoops") return court.hoops >= 4;
    return true;
  });

  if (!city) {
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
          {filteredCourts.length === 0 ? (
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
                  busyLevel={mockBusyLevels[court.id]}
                  lastUpdated="5 min ago"
                  onVote={handleVote}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}