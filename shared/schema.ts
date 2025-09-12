import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const cities = pgTable("cities", {
  slug: text("slug").primaryKey(),
  name: text("name").notNull(),
  state: text("state").notNull(),
});

export const courts = pgTable("courts", {
  id: integer("id").primaryKey(),
  city_slug: text("city_slug").references(() => cities.slug).notNull(),
  name: text("name").notNull(),
  neighborhood: text("neighborhood").notNull(),
  state: text("state").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  surface: text("surface").notNull(),
  indoor: boolean("indoor").notNull().default(false),
  lights: boolean("lights").notNull().default(false),
  hoops: integer("hoops").notNull(),
  image_url: text("image_url").notNull(),
  image_attribution: text("image_attribution").default(""),
});

export const courtVotes = pgTable("court_votes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  court_id: integer("court_id").references(() => courts.id).notNull(),
  busy_level: text("busy_level").notNull(), // 'low', 'medium', 'high'
  voted_at: text("voted_at").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertCitySchema = createInsertSchema(cities);
export const insertCourtSchema = createInsertSchema(courts);
export const BusyLevelEnum = z.enum(['low', 'medium', 'high']);
export type BusyLevel = z.infer<typeof BusyLevelEnum>;

export const insertCourtVoteSchema = createInsertSchema(courtVotes).pick({
  court_id: true,
  busy_level: true,
}).extend({
  busy_level: BusyLevelEnum,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type City = typeof cities.$inferSelect;
export type Court = typeof courts.$inferSelect;
export type CourtVote = typeof courtVotes.$inferSelect;
export type InsertCity = z.infer<typeof insertCitySchema>;
export type InsertCourt = z.infer<typeof insertCourtSchema>;
export type InsertCourtVote = z.infer<typeof insertCourtVoteSchema>;