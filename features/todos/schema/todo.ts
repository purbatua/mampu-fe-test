import { z } from 'zod';

export const apiTodoSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string(),
  completed: z.boolean(),
});

export type ApiTodo = z.infer<typeof apiTodoSchema>;
