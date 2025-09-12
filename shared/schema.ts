import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer, boolean, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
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
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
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
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type City = typeof cities.$inferSelect;
export type Court = typeof courts.$inferSelect;
export type CourtVote = typeof courtVotes.$inferSelect;
export type InsertCity = z.infer<typeof insertCitySchema>;
export type InsertCourt = z.infer<typeof insertCourtSchema>;
export type InsertCourtVote = z.infer<typeof insertCourtVoteSchema>;