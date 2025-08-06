import { type User, type InsertUser, type Trip, type InsertTrip } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getTrip(id: string): Promise<Trip | undefined>;
  createTrip(trip: InsertTrip): Promise<Trip>;
  getTripsByUser(userId: string): Promise<Trip[]>;
  updateTrip(id: string, updates: Partial<Trip>): Promise<Trip | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private trips: Map<string, Trip>;

  constructor() {
    this.users = new Map();
    this.trips = new Map();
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

  async getTrip(id: string): Promise<Trip | undefined> {
    return this.trips.get(id);
  }

  async createTrip(insertTrip: InsertTrip): Promise<Trip> {
    const id = randomUUID();
    const trip: Trip = { 
      id, 
      createdAt: new Date(),
      destination: insertTrip.destination,
      departureDate: insertTrip.departureDate,
      returnDate: insertTrip.returnDate,
      budget: insertTrip.budget,
      children: insertTrip.children || 0,
      adults: insertTrip.adults || 1,
      interests: (insertTrip.interests || []) as string[],
      userId: insertTrip.userId || null,
      accommodation: insertTrip.accommodation || null,
      travelStyle: insertTrip.travelStyle || null,
      itinerary: insertTrip.itinerary || null,
      totalCost: insertTrip.totalCost || null,
      carbonFootprint: insertTrip.carbonFootprint || null
    };
    this.trips.set(id, trip);
    return trip;
  }

  async getTripsByUser(userId: string): Promise<Trip[]> {
    return Array.from(this.trips.values()).filter(
      (trip) => trip.userId === userId,
    );
  }

  async updateTrip(id: string, updates: Partial<Trip>): Promise<Trip | undefined> {
    const trip = this.trips.get(id);
    if (!trip) return undefined;
    
    const updatedTrip = { ...trip, ...updates };
    this.trips.set(id, updatedTrip);
    return updatedTrip;
  }
}

export const storage = new MemStorage();
