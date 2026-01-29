import { clicks, type Click, type InsertClick } from "@shared/schema";
import { db } from "./db";
import { eq, sql, and } from "drizzle-orm";

export interface IStorage {
  createClick(insertClick: InsertClick): Promise<Click>;
  getClicksForDate(date: string): Promise<Click[]>;
  getAllClicks(): Promise<Click[]>;
}

export class DatabaseStorage implements IStorage {
  async createClick(insertClick: InsertClick): Promise<Click> {
    const now = new Date();
    // Format YYYY-MM-DD
    const date = now.toISOString().split('T')[0];
    // Format HH:MM
    const time = now.toTimeString().slice(0, 5);

    // Get max seq for today
    const [result] = await db
      .select({ maxSeq: sql<number>`max(${clicks.seq})` })
      .from(clicks)
      .where(eq(clicks.date, date));

    const seq = (result?.maxSeq || 0) + 1;

    const [click] = await db
      .insert(clicks)
      .values({
        button: insertClick.button,
        seq,
        date,
        time,
      })
      .returning();

    return click;
  }

  async getClicksForDate(date: string): Promise<Click[]> {
    return await db
      .select()
      .from(clicks)
      .where(eq(clicks.date, date))
      .orderBy(sql`${clicks.id} DESC`);
  }

  async getAllClicks(): Promise<Click[]> {
    return await db
      .select()
      .from(clicks)
      .orderBy(sql`${clicks.id} DESC`);
  }
}

export const storage = new DatabaseStorage();
