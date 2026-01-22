import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const clicks = pgTable("clicks", {
  id: serial("id").primaryKey(),
  button: text("button").notNull(),
  seq: integer("seq").notNull(),
  date: text("date").notNull(), // YYYY-MM-DD
  time: text("time").notNull(), // HH:MM
});

export const insertClickSchema = createInsertSchema(clicks).pick({
  button: true,
});

export type Click = typeof clicks.$inferSelect;
export type InsertClick = z.infer<typeof insertClickSchema>;
