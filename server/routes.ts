import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/months", async (req, res) => {
    try {
      const months = await storage.getAvailableMonths();
      res.json(months);
    } catch (error) {
      console.error("Error fetching months:", error);
      res.status(500).json({ error: "Failed to fetch available months" });
    }
  });

  app.get("/api/radar/:month/:nation", async (req, res) => {
    try {
      const { month, nation } = req.params;
      
      if (nation !== "domestic" && nation !== "import") {
        return res.status(400).json({ error: "Nation must be 'domestic' or 'import'" });
      }

      const models = await storage.getRadarModels(month, nation);
      res.json(models);
    } catch (error) {
      console.error("Error fetching radar models:", error);
      res.status(500).json({ error: "Failed to fetch radar models" });
    }
  });

  return httpServer;
}
