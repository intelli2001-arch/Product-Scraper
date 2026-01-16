import { z } from "zod";

export const radarModelSchema = z.object({
  id: z.string(),
  modelName: z.string(),
  brand: z.string(),
  sales: z.number(),
  prevSales: z.number(),
  momAbs: z.number(),
  momPct: z.number(),
  rank: z.number(),
  prevRank: z.number(),
  rankChange: z.number(),
  score: z.number(),
  nation: z.enum(["domestic", "import"]),
  month: z.string(),
  danawaUrl: z.string(),
});

export type RadarModel = z.infer<typeof radarModelSchema>;

export const insertRadarModelSchema = radarModelSchema.omit({ id: true });
export type InsertRadarModel = z.infer<typeof insertRadarModelSchema>;

export const radarQuerySchema = z.object({
  month: z.string().optional(),
  nation: z.enum(["domestic", "import"]).optional(),
  minSales: z.number().optional(),
  excludeNew: z.boolean().optional(),
});

export type RadarQuery = z.infer<typeof radarQuerySchema>;

export const availableMonthSchema = z.object({
  value: z.string(),
  label: z.string(),
});

export type AvailableMonth = z.infer<typeof availableMonthSchema>;
