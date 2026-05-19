import { z } from 'zod';

export const apiPostSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string(),
  body: z.string(),
});

export type ApiPost = z.infer<typeof apiPostSchema>;
