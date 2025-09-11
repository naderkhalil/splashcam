import { type User, type InsertUser, type City, type InsertCity, type Court, type InsertCourt, type CourtVote, type InsertCourtVote, type BusyLevel } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // City methods
  getCities(): Promise<City[]>;
  getCity(slug: string): Promise<City | undefined>;
  createCity(city: InsertCity): Promise<City>;
  
  // Court methods
  getCourts(): Promise<Court[]>;
  getCourtsByCity(citySlug: string): Promise<Court[]>;
  getCourt(id: number): Promise<Court | undefined>;
  createCourt(court: InsertCourt): Promise<Court>;
  
  // Court voting methods
  getCourtVotes(courtId: number): Promise<CourtVote[]>;
  addCourtVote(vote: InsertCourtVote): Promise<CourtVote>;
  getCourtBusyLevel(courtId: number): Promise<{ level: BusyLevel; lastUpdated: string; voteCount: number }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private cities: Map<string, City>;
  private courts: Map<number, Court>;
  private courtVotes: Map<string, CourtVote>;
  private courtIdCounter: number;

  constructor() {
    this.users = new Map();
    this.cities = new Map();
    this.courts = new Map();
    this.courtVotes = new Map();
    this.courtIdCounter = 1;
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // City methods
  async getCities(): Promise<City[]> {
    return Array.from(this.cities.values());
  }

  async getCity(slug: string): Promise<City | undefined> {
    return this.cities.get(slug);
  }

  async createCity(insertCity: InsertCity): Promise<City> {
    const city: City = { ...insertCity };
    this.cities.set(city.slug, city);
    return city;
  }

  // Court methods
  async getCourts(): Promise<Court[]> {
    return Array.from(this.courts.values());
  }

  async getCourtsByCity(citySlug: string): Promise<Court[]> {
    return Array.from(this.courts.values()).filter(court => court.city_slug === citySlug);
  }

  async getCourt(id: number): Promise<Court | undefined> {
    return this.courts.get(id);
  }

  async createCourt(insertCourt: InsertCourt): Promise<Court> {
    const id = this.courtIdCounter++;
    const court: Court = { ...insertCourt, id };
    this.courts.set(id, court);
    return court;
  }

  // Court voting methods
  async getCourtVotes(courtId: number): Promise<CourtVote[]> {
    return Array.from(this.courtVotes.values()).filter(vote => vote.court_id === courtId);
  }

  async addCourtVote(insertVote: InsertCourtVote): Promise<CourtVote> {
    const id = randomUUID();
    const vote: CourtVote = {
      ...insertVote,
      id,
      voted_at: new Date().toISOString()
    };
    this.courtVotes.set(id, vote);
    return vote;
  }

  async getCourtBusyLevel(courtId: number): Promise<{ level: BusyLevel; lastUpdated: string; voteCount: number }> {
    const votes = await this.getCourtVotes(courtId);
    
    if (votes.length === 0) {
      return {
        level: 'low',
        lastUpdated: new Date().toISOString(),
        voteCount: 0
      };
    }

    // Get votes from last hour only
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentVotes = votes.filter(vote => new Date(vote.voted_at) > oneHourAgo);
    
    if (recentVotes.length === 0) {
      return {
        level: 'low',
        lastUpdated: votes[votes.length - 1]?.voted_at || new Date().toISOString(),
        voteCount: 0
      };
    }

    // Calculate average busy level
    const levelValues = { low: 1, medium: 2, high: 3 };
    const avgLevel = recentVotes.reduce((sum, vote) => sum + levelValues[vote.busy_level as BusyLevel], 0) / recentVotes.length;
    
    let level: BusyLevel;
    if (avgLevel <= 1.4) level = 'low';
    else if (avgLevel <= 2.4) level = 'medium';
    else level = 'high';

    return {
      level,
      lastUpdated: recentVotes[recentVotes.length - 1].voted_at,
      voteCount: recentVotes.length
    };
  }

  private initializeSampleData() {
    // Add cities
    const cities = [
      { slug: 'san-diego', name: 'San Diego', state: 'CA' },
      { slug: 'los-angeles', name: 'Los Angeles', state: 'CA' },
      { slug: 'san-francisco', name: 'San Francisco', state: 'CA' },
      { slug: 'new-york', name: 'New York', state: 'NY' }
    ];
    
    cities.forEach(city => this.cities.set(city.slug, city));

    // Add courts
    const courts: Court[] = [
      {
        id: 1,
        city_slug: 'san-diego',
        name: 'Sunset Cliffs Courts',
        neighborhood: 'Ocean Beach',
        state: 'CA',
        lat: 32.7357,
        lng: -117.2547,
        surface: 'asphalt',
        indoor: false,
        lights: true,
        hoops: 2
      },
      {
        id: 2,
        city_slug: 'san-diego',
        name: 'Balboa Park Courts',
        neighborhood: 'Balboa Park',
        state: 'CA',
        lat: 32.7341,
        lng: -117.1443,
        surface: 'concrete',
        indoor: false,
        lights: true,
        hoops: 4
      },
      {
        id: 3,
        city_slug: 'los-angeles',
        name: 'Venice Beach Courts',
        neighborhood: 'Venice',
        state: 'CA',
        lat: 33.9850,
        lng: -118.4695,
        surface: 'asphalt',
        indoor: false,
        lights: true,
        hoops: 3
      },
      {
        id: 4,
        city_slug: 'san-francisco',
        name: 'Mission Dolores Courts',
        neighborhood: 'Mission',
        state: 'CA',
        lat: 37.7599,
        lng: -122.4148,
        surface: 'concrete',
        indoor: false,
        lights: false,
        hoops: 2
      },
      {
        id: 5,
        city_slug: 'new-york',
        name: 'The Cage at West 4th',
        neighborhood: 'Greenwich Village',
        state: 'NY',
        lat: 40.7308,
        lng: -74.0025,
        surface: 'asphalt',
        indoor: false,
        lights: true,
        hoops: 4
      }
    ];
    
    courts.forEach(court => {
      this.courts.set(court.id, court);
      this.courtIdCounter = Math.max(this.courtIdCounter, court.id + 1);
    });

    // Add some sample votes
    const sampleVotes = [
      { court_id: 1, busy_level: 'medium' as BusyLevel },
      { court_id: 2, busy_level: 'low' as BusyLevel },
      { court_id: 3, busy_level: 'high' as BusyLevel },
      { court_id: 4, busy_level: 'low' as BusyLevel },
      { court_id: 5, busy_level: 'high' as BusyLevel }
    ];
    
    sampleVotes.forEach(vote => {
      const id = randomUUID();
      const courtVote: CourtVote = {
        ...vote,
        id,
        voted_at: new Date(Date.now() - Math.random() * 30 * 60 * 1000).toISOString() // Random time in last 30 minutes
      };
      this.courtVotes.set(id, courtVote);
    });
  }
}

export const storage = new MemStorage();
