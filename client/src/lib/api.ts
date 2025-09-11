import { apiRequest } from './queryClient';
import type { City, Court, BusyLevel } from '@shared/schema';

// Enhanced types for API responses
export interface CourtWithBusyLevel extends Court {
  busyLevel: BusyLevel;
  lastUpdated: string;
  voteCount: number;
}

export interface VoteResponse {
  vote: {
    id: string;
    court_id: number;
    busy_level: BusyLevel;
    voted_at: string;
  };
  busyLevel: BusyLevel;
  lastUpdated: string;
  voteCount: number;
}

// API functions
export const api = {
  cities: {
    getAll: async (): Promise<City[]> => {
      const response = await fetch('/api/cities');
      if (!response.ok) throw new Error('Failed to fetch cities');
      return response.json();
    },
    
    getBySlug: async (slug: string): Promise<City> => {
      const response = await fetch(`/api/cities/${slug}`);
      if (!response.ok) throw new Error('Failed to fetch city');
      return response.json();
    },
    
    getCourts: async (citySlug: string): Promise<CourtWithBusyLevel[]> => {
      const response = await fetch(`/api/cities/${citySlug}/courts`);
      if (!response.ok) throw new Error('Failed to fetch courts');
      return response.json();
    }
  },

  courts: {
    getById: async (id: number): Promise<CourtWithBusyLevel> => {
      const response = await fetch(`/api/courts/${id}`);
      if (!response.ok) throw new Error('Failed to fetch court');
      return response.json();
    },

    vote: async (courtId: number, busyLevel: BusyLevel): Promise<VoteResponse> => {
      const response = await apiRequest('POST', `/api/courts/${courtId}/vote`, {
        busy_level: busyLevel
      });
      return response.json();
    }
  }
};

// Query keys for React Query
export const queryKeys = {
  cities: ['api', 'cities'] as const,
  city: (slug: string) => ['api', 'cities', slug] as const,
  cityCourts: (slug: string) => ['api', 'cities', slug, 'courts'] as const,
  court: (id: number) => ['api', 'courts', id] as const,
  courts: ['api', 'courts'] as const,
};