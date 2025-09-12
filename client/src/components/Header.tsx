import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { CitySelector } from "@/components/CitySelector";
import { MapPin, Menu, X, User, LogIn, LogOut } from "lucide-react";
import { api, queryKeys } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";

export function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  
  const { data: cities = [], isLoading } = useQuery({
    queryKey: queryKeys.cities,
    queryFn: api.cities.getAll,
  });

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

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
            <CitySelector cities={cities} isLoading={isLoading} />
            <Button
              variant={location === "/" ? "default" : "ghost"}
              size="sm"
              asChild
              data-testid="link-home"
            >
              <Link href="/">Home</Link>
            </Button>
            
            {/* Authentication Button */}
            {authLoading ? (
              <Button variant="ghost" size="sm" disabled>
                <User className="w-4 h-4" />
              </Button>
            ) : isAuthenticated ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {user?.firstName || user?.email}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Button
                variant="default"
                size="sm"
                onClick={handleLogin}
                data-testid="button-login"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Log In
              </Button>
            )}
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
              <CitySelector cities={cities} isLoading={isLoading} />
              <Button
                variant={location === "/" ? "default" : "ghost"}
                size="sm"
                asChild
                className="w-full justify-start"
                data-testid="link-home-mobile"
              >
                <Link href="/">Home</Link>
              </Button>
              
              {/* Mobile Authentication */}
              {authLoading ? (
                <Button variant="ghost" size="sm" disabled className="w-full justify-start">
                  <User className="w-4 h-4 mr-2" />
                  Loading...
                </Button>
              ) : isAuthenticated ? (
                <div className="space-y-2">
                  <div className="px-3 py-2 text-sm text-muted-foreground">
                    Logged in as {user?.firstName || user?.email}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="w-full justify-start"
                    data-testid="button-logout-mobile"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Log Out
                  </Button>
                </div>
              ) : (
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleLogin}
                  className="w-full justify-start"
                  data-testid="button-login-mobile"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Log In
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}