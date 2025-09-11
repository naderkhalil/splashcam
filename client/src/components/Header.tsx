import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { CitySelector } from "@/components/CitySelector";
import { MapPin, Menu, X } from "lucide-react";

//todo: remove mock functionality - cities will come from API
const mockCities = [
  { slug: "san-diego", name: "San Diego", state: "CA" },
  { slug: "los-angeles", name: "Los Angeles", state: "CA" },
  { slug: "san-francisco", name: "San Francisco", state: "CA" },
  { slug: "new-york", name: "New York", state: "NY" },
];

export function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover-elevate rounded-lg p-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-display font-black text-foreground tracking-tight">SPLASH CAM</h1>
              <p className="text-xs text-primary hidden sm:block font-semibold">LIVE COURT VIEWS</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            <CitySelector cities={mockCities} />
            <Button
              variant={location === "/" ? "default" : "ghost"}
              size="sm"
              asChild
              data-testid="link-home"
            >
              <Link href="/">Home</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="space-y-2">
              <CitySelector cities={mockCities} />
              <Button
                variant={location === "/" ? "default" : "ghost"}
                size="sm"
                asChild
                className="w-full justify-start"
                data-testid="link-home-mobile"
              >
                <Link href="/">Home</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}