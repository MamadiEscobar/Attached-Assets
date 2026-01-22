import { z } from "zod";
import { insertClickSchema, clicks } from "./schema";

export const api = {
  clicks: {
    create: {
      method: "POST" as const,
      path: "/api/click",
      input: insertClickSchema,
      responses: {
        201: z.custom<typeof clicks.$inferSelect>(),
      },
    },
    today: {
      method: "GET" as const,
      path: "/api/today",
      responses: {
        200: z.array(z.custom<typeof clicks.$inferSelect>()),
      },
    },
  },
};
