import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { travelPreferencesSchema } from "@shared/schema";
import { generateItinerary, optimizeItinerary } from "./services/openai";
import { getWeatherData } from "./services/weather";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Generate trip itinerary
  app.post("/api/trips/generate", async (req, res) => {
    try {
      const preferences = travelPreferencesSchema.parse(req.body);
      
      // Generate AI-powered itinerary
      const itinerary = await generateItinerary(preferences);
      
      // Calculate carbon footprint (simplified calculation)
      const carbonFootprint = calculateCarbonFootprint(itinerary);
      
      // Create trip in storage
      const trip = await storage.createTrip({
        userId: null, // For now, no user auth
        destination: preferences.destination,
        departureDate: new Date(preferences.departureDate),
        returnDate: new Date(preferences.returnDate),
        budget: preferences.budget,
        adults: preferences.adults,
        children: preferences.children,
        interests: preferences.interests,
        accommodation: preferences.accommodation,
        travelStyle: preferences.travelStyle,
        itinerary: itinerary as any,
        totalCost: itinerary.overview.totalCost,
        carbonFootprint: carbonFootprint
      });
      
      res.json({
        tripId: trip.id,
        itinerary,
        carbonFootprint,
        totalCost: itinerary.overview.totalCost
      });
      
    } catch (error) {
      console.error("Trip generation error:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Invalid preferences", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          message: error instanceof Error ? error.message : "Failed to generate trip"
        });
      }
    }
  });
  
  // Get trip by ID
  app.get("/api/trips/:id", async (req, res) => {
    try {
      const trip = await storage.getTrip(req.params.id);
      if (!trip) {
        return res.status(404).json({ message: "Trip not found" });
      }
      res.json(trip);
    } catch (error) {
      console.error("Get trip error:", error);
      res.status(500).json({ message: "Failed to retrieve trip" });
    }
  });
  
  // Optimize itinerary
  app.post("/api/trips/:id/optimize", async (req, res) => {
    try {
      const { feedback } = req.body;
      const trip = await storage.getTrip(req.params.id);
      
      if (!trip || !trip.itinerary) {
        return res.status(404).json({ message: "Trip not found" });
      }
      
      const optimizedItinerary = await optimizeItinerary(trip.itinerary, feedback);
      const carbonFootprint = calculateCarbonFootprint(optimizedItinerary);
      
      const updatedTrip = await storage.updateTrip(req.params.id, {
        itinerary: optimizedItinerary,
        totalCost: optimizedItinerary.overview.totalCost,
        carbonFootprint
      });
      
      res.json({
        itinerary: optimizedItinerary,
        carbonFootprint,
        totalCost: optimizedItinerary.overview.totalCost
      });
      
    } catch (error) {
      console.error("Optimize trip error:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to optimize trip"
      });
    }
  });
  
  // Get weather data
  app.get("/api/weather/:location", async (req, res) => {
    try {
      const { location } = req.params;
      const { start, end } = req.query;
      
      const weatherData = await getWeatherData(
        location, 
        start && end ? { start: start as string, end: end as string } : undefined
      );
      
      res.json(weatherData);
    } catch (error) {
      console.error("Weather API error:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to get weather data"
      });
    }
  });
  
  // Mock booking endpoint
  app.post("/api/bookings", async (req, res) => {
    try {
      const { tripId, components } = req.body;
      
      // Simulate booking process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const bookingId = `BK${Date.now()}`;
      
      res.json({
        bookingId,
        status: "confirmed",
        confirmationNumber: `CNF${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
        message: "Your trip has been successfully booked!"
      });
      
    } catch (error) {
      console.error("Booking error:", error);
      res.status(500).json({ message: "Booking failed. Please try again." });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function calculateCarbonFootprint(itinerary: any): number {
  // Simplified carbon footprint calculation
  const flightEmissions = (itinerary.flights.outbound.price + itinerary.flights.return.price) * 0.002;
  const hotelEmissions = itinerary.accommodations.reduce((total: number, acc: any) => 
    total + (acc.nights * 30), 0); // 30kg CO2 per night
  const transportEmissions = itinerary.transportation.totalCost * 0.1;
  
  return Math.round((flightEmissions + hotelEmissions + transportEmissions) * 100) / 100;
}
