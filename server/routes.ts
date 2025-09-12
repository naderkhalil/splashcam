import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCourtVoteSchema } from "@shared/schema";
import { z } from "zod";
import express from "express";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // JSON middleware is already added in server/index.ts

  // GET /api/cities - Get all cities
  app.get('/api/cities', async (req, res) => {
    try {
      const cities = await storage.getCities();
      res.json(cities);
    } catch (error) {
      console.error('Error fetching cities:', error);
      res.status(500).json({ error: 'Failed to fetch cities' });
    }
  });

  // GET /api/cities/:slug - Get specific city
  app.get('/api/cities/:slug', async (req, res) => {
    try {
      const { slug } = req.params;
      const city = await storage.getCity(slug);
      
      if (!city) {
        return res.status(404).json({ error: 'City not found' });
      }
      
      res.json(city);
    } catch (error) {
      console.error('Error fetching city:', error);
      res.status(500).json({ error: 'Failed to fetch city' });
    }
  });

  // GET /api/cities/:slug/courts - Get courts for a specific city
  app.get('/api/cities/:slug/courts', async (req, res) => {
    try {
      const { slug } = req.params;
      const courts = await storage.getCourtsByCity(slug);
      
      // Enhance courts with busy level information
      const courtsWithBusyLevel = await Promise.all(
        courts.map(async (court) => {
          const busyInfo = await storage.getCourtBusyLevel(court.id);
          return {
            ...court,
            busyLevel: busyInfo.level,
            lastUpdated: busyInfo.lastUpdated,
            voteCount: busyInfo.voteCount
          };
        })
      );
      
      res.json(courtsWithBusyLevel);
    } catch (error) {
      console.error('Error fetching courts for city:', error);
      res.status(500).json({ error: 'Failed to fetch courts' });
    }
  });

  // GET /api/courts/:id - Get specific court
  app.get('/api/courts/:id', async (req, res) => {
    try {
      const courtId = parseInt(req.params.id);
      
      if (isNaN(courtId)) {
        return res.status(400).json({ error: 'Invalid court ID' });
      }
      
      const court = await storage.getCourt(courtId);
      
      if (!court) {
        return res.status(404).json({ error: 'Court not found' });
      }
      
      // Get busy level information
      const busyInfo = await storage.getCourtBusyLevel(courtId);
      
      const courtWithBusyLevel = {
        ...court,
        busyLevel: busyInfo.level,
        lastUpdated: busyInfo.lastUpdated,
        voteCount: busyInfo.voteCount
      };
      
      res.json(courtWithBusyLevel);
    } catch (error) {
      console.error('Error fetching court:', error);
      res.status(500).json({ error: 'Failed to fetch court' });
    }
  });

  // POST /api/courts/:id/vote - Vote on court busy level
  app.post('/api/courts/:id/vote', async (req, res) => {
    try {
      const courtId = parseInt(req.params.id);
      
      if (isNaN(courtId)) {
        return res.status(400).json({ error: 'Invalid court ID' });
      }
      
      // Validate court exists
      const court = await storage.getCourt(courtId);
      if (!court) {
        return res.status(404).json({ error: 'Court not found' });
      }
      
      // Validate request body
      const voteData = insertCourtVoteSchema.parse({
        court_id: courtId,
        busy_level: req.body.busy_level
      });
      
      // Add the vote
      const vote = await storage.addCourtVote(voteData);
      
      // Return updated busy level
      const busyInfo = await storage.getCourtBusyLevel(courtId);
      
      res.json({
        vote,
        busyLevel: busyInfo.level,
        lastUpdated: busyInfo.lastUpdated,
        voteCount: busyInfo.voteCount
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: 'Invalid vote data', 
          details: error.errors 
        });
      }
      
      console.error('Error submitting vote:', error);
      res.status(500).json({ error: 'Failed to submit vote' });
    }
  });

  // GET /api/courts - Get all courts (for admin/debugging)
  app.get('/api/courts', async (req, res) => {
    try {
      const courts = await storage.getCourts();
      res.json(courts);
    } catch (error) {
      console.error('Error fetching all courts:', error);
      res.status(500).json({ error: 'Failed to fetch courts' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
