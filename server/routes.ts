import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.clicks.create.path, async (req, res) => {
    try {
      const input = api.clicks.create.input.parse(req.body);
      const click = await storage.createClick(input);
      res.status(201).json(click);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  app.get(api.clicks.today.path, async (req, res) => {
    const now = new Date();
    const date = now.toISOString().split('T')[0];
    const clicks = await storage.getClicksForDate(date);
    res.json(clicks);
  });

  app.get("/api/export/csv", async (_req, res) => {
    try {
      const allClicks = await storage.getAllClicks();
      console.log(`Exporting ${allClicks.length} clicks`);
      
      // Generate CSV content
      const headers = ["ID", "Button", "Sequence", "Date", "Time"];
      const rows = allClicks.map(c => [
        c.id,
        c.button,
        c.seq,
        c.date,
        c.time
      ]);
      
      const csvContent = [
        headers.join(";"),
        ...rows.map(r => r.join(";"))
      ].join("\r\n"); // Use CRLF for better Excel compatibility
      
      // Clear any previous headers and set correctly
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader("Content-Disposition", "attachment; filename=cliques.csv");
      res.status(200).send("\uFEFF" + csvContent); // Add BOM for Excel UTF-8 support
    } catch (err) {
      console.error("Export error:", err);
      res.status(500).json({ message: "Error exporting data" });
    }
  });

  return httpServer;
}
