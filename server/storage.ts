import { type User, type UpsertUser, type InsertUser, type City, type InsertCity, type Court, type InsertCourt, type CourtVote, type InsertCourtVote, type BusyLevel } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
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

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existingUser = this.users.get(userData.id!);
    const user: User = {
      ...userData,
      id: userData.id!,
      email: userData.email || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: userData.profileImageUrl || null,
      createdAt: existingUser?.createdAt || new Date(),
      updatedAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      email: insertUser.email || null,
      firstName: insertUser.firstName || null,
      lastName: insertUser.lastName || null,
      profileImageUrl: insertUser.profileImageUrl || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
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
    const court: Court = { 
      ...insertCourt, 
      id,
      indoor: insertCourt.indoor ?? false,
      lights: insertCourt.lights ?? false,
      image_attribution: insertCourt.image_attribution ?? ""
    };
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
      // San Diego courts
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
        hoops: 2,
        image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Ben Hershey on Unsplash'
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
        hoops: 4,
        image_url: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Logan Weaver on Unsplash'
      },
      {
        id: 3,
        city_slug: 'san-diego',
        name: 'Mission Beach Courts',
        neighborhood: 'Mission Beach',
        state: 'CA',
        lat: 32.7767,
        lng: -117.2533,
        surface: 'asphalt',
        indoor: false,
        lights: false,
        hoops: 2,
        image_url: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Logan Weaver on Unsplash'
      },
      
      // Los Angeles courts
      {
        id: 4,
        city_slug: 'los-angeles',
        name: 'Venice Beach Courts',
        neighborhood: 'Venice',
        state: 'CA',
        lat: 33.9850,
        lng: -118.4695,
        surface: 'asphalt',
        indoor: false,
        lights: true,
        hoops: 3,
        image_url: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Venice Beach Basketball Courts - Photo by Ben Hershey on Unsplash'
      },
      {
        id: 5,
        city_slug: 'los-angeles',
        name: 'Echo Park Courts',
        neighborhood: 'Echo Park',
        state: 'CA',
        lat: 34.0786,
        lng: -118.2599,
        surface: 'asphalt',
        indoor: false,
        lights: false,
        hoops: 2,
        image_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Markus Spiske on Unsplash'
      },
      {
        id: 6,
        city_slug: 'los-angeles',
        name: 'Pan Pacific Park Courts',
        neighborhood: 'Fairfax',
        state: 'CA',
        lat: 34.0751,
        lng: -118.3495,
        surface: 'concrete',
        indoor: false,
        lights: true,
        hoops: 4,
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Edgar Chaparro on Unsplash'
      },
      
      // San Francisco courts
      {
        id: 7,
        city_slug: 'san-francisco',
        name: 'Mission Dolores Courts',
        neighborhood: 'Mission',
        state: 'CA',
        lat: 37.7599,
        lng: -122.4148,
        surface: 'concrete',
        indoor: false,
        lights: false,
        hoops: 2,
        image_url: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Mission_Dolores_Park.JPG',
        image_attribution: 'Mission Dolores Park - Wikimedia Commons (CC BY-SA 3.0)'
      },
      {
        id: 8,
        city_slug: 'san-francisco',
        name: 'Panhandle Courts',
        neighborhood: 'Panhandle',
        state: 'CA',
        lat: 37.7719,
        lng: -122.4453,
        surface: 'asphalt',
        indoor: false,
        lights: false,
        hoops: 2,
        image_url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Peter Berko on Unsplash'
      },
      {
        id: 9,
        city_slug: 'san-francisco',
        name: 'Joe DiMaggio Courts',
        neighborhood: 'North Beach',
        state: 'CA',
        lat: 37.8026,
        lng: -122.4143,
        surface: 'concrete',
        indoor: false,
        lights: true,
        hoops: 2,
        image_url: 'https://images.unsplash.com/photo-1588020961085-5e4b42b8e8d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Keith Tan on Unsplash'
      },
      {
        id: 10,
        city_slug: 'san-francisco',
        name: 'Hayes Valley Courts',
        neighborhood: 'Hayes Valley',
        state: 'CA',
        lat: 37.7749,
        lng: -122.4244,
        surface: 'asphalt',
        indoor: false,
        lights: true,
        hoops: 2,
        image_url: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Lorenzo Marzullo on Unsplash'
      },
      {
        id: 11,
        city_slug: 'san-francisco',
        name: 'Glen Park Courts',
        neighborhood: 'Glen Park',
        state: 'CA',
        lat: 37.7337,
        lng: -122.4331,
        surface: 'concrete',
        indoor: false,
        lights: true,
        hoops: 4,
        image_url: 'https://images.unsplash.com/photo-1607686034107-5b43d5b21206?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Pavel Neznanov on Unsplash'
      },
      
      // New York courts
      {
        id: 12,
        city_slug: 'new-york',
        name: 'The Cage at West 4th',
        neighborhood: 'Greenwich Village',
        state: 'NY',
        lat: 40.7308,
        lng: -74.0025,
        surface: 'asphalt',
        indoor: false,
        lights: true,
        hoops: 4,
        image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/West_4th_St_Courts_td_%282019-03-27%29_07.jpg/1200px-West_4th_St_Courts_td_%282019-03-27%29_07.jpg',
        image_attribution: 'The Cage at West 4th Street - Wikimedia Commons (CC BY-SA 4.0)'
      },
      {
        id: 13,
        city_slug: 'new-york',
        name: 'Rucker Park',
        neighborhood: 'Harlem',
        state: 'NY',
        lat: 40.8283,
        lng: -73.9375,
        surface: 'asphalt',
        indoor: false,
        lights: true,
        hoops: 4,
        image_url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Rucker_Park_%28WTM_wikiWhat_036%29.jpg/1200px-Rucker_Park_%28WTM_wikiWhat_036%29.jpg',
        image_attribution: 'Rucker Park, Harlem - Wikimedia Commons (CC BY-SA 3.0)'
      },
      {
        id: 14,
        city_slug: 'new-york',
        name: 'Tompkins Square Park Courts',
        neighborhood: 'East Village',
        state: 'NY',
        lat: 40.7264,
        lng: -73.9816,
        surface: 'asphalt',
        indoor: false,
        lights: true,
        hoops: 4,
        image_url: 'https://images.unsplash.com/photo-1591117207239-788bf8de6c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Ousa Chea on Unsplash'
      },
      {
        id: 15,
        city_slug: 'new-york',
        name: 'Brooklyn Bridge Park Courts',
        neighborhood: 'Brooklyn Heights',
        state: 'NY',
        lat: 40.7024,
        lng: -73.9969,
        surface: 'concrete',
        indoor: false,
        lights: true,
        hoops: 6,
        image_url: 'https://images.unsplash.com/photo-1553300911-c9250a9f2c82?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        image_attribution: 'Photo by Paul Green on Unsplash'
      }
    ];
    
    courts.forEach(court => {
      this.courts.set(court.id, court);
      this.courtIdCounter = Math.max(this.courtIdCounter, court.id + 1);
    });

    // Add some sample votes
    const sampleVotes = [
      // San Diego
      { court_id: 1, busy_level: 'medium' as BusyLevel },
      { court_id: 2, busy_level: 'low' as BusyLevel },
      { court_id: 3, busy_level: 'high' as BusyLevel },
      // Los Angeles
      { court_id: 4, busy_level: 'high' as BusyLevel },
      { court_id: 5, busy_level: 'low' as BusyLevel },
      { court_id: 6, busy_level: 'medium' as BusyLevel },
      // San Francisco
      { court_id: 7, busy_level: 'low' as BusyLevel },
      { court_id: 8, busy_level: 'medium' as BusyLevel },
      { court_id: 9, busy_level: 'high' as BusyLevel },
      { court_id: 10, busy_level: 'medium' as BusyLevel },
      { court_id: 11, busy_level: 'low' as BusyLevel },
      // New York
      { court_id: 12, busy_level: 'high' as BusyLevel },
      { court_id: 13, busy_level: 'medium' as BusyLevel },
      { court_id: 14, busy_level: 'low' as BusyLevel },
      { court_id: 15, busy_level: 'high' as BusyLevel }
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
