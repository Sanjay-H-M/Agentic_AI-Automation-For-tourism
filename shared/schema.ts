import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const trips = pgTable("trips", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  destination: text("destination").notNull(),
  departureDate: timestamp("departure_date").notNull(),
  returnDate: timestamp("return_date").notNull(),
  budget: text("budget").notNull(),
  adults: integer("adults").notNull().default(1),
  children: integer("children").notNull().default(0),
  interests: json("interests").$type<string[]>().notNull().default([]),
  accommodation: text("accommodation"),
  travelStyle: text("travel_style"),
  itinerary: json("itinerary").$type<any>(),
  totalCost: real("total_cost"),
  carbonFootprint: real("carbon_footprint"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const travelPreferencesSchema = createInsertSchema(trips).pick({
  destination: true,
  departureDate: true,
  returnDate: true,
  budget: true,
  adults: true,
  children: true,
  interests: true,
  accommodation: true,
  travelStyle: true,
}).extend({
  destination: z.string().min(1, "Destination is required"),
  departureDate: z.string().min(1, "Departure date is required"),
  returnDate: z.string().min(1, "Return date is required"),
  budget: z.string().min(1, "Budget is required"),
  adults: z.number().min(1, "At least one adult is required"),
  children: z.number().min(0, "Children count cannot be negative"),
  interests: z.array(z.string()).min(1, "Select at least one interest"),
  accommodation: z.string().optional(),
  travelStyle: z.string().optional(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertTripSchema = createInsertSchema(trips).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Trip = typeof trips.$inferSelect;
export type InsertTrip = z.infer<typeof insertTripSchema>;
export type TravelPreferences = z.infer<typeof travelPreferencesSchema>;
