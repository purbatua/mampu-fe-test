import { ApiPost } from '@/features/posts/schema/post';
import { ApiTodo } from '@/features/todos/schema/todo';
import { z } from 'zod';

export const apiUserSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  email: z.email(),
  address: z.object({
    street: z.string(),
    suite: z.string(),
    city: z.string(),
    zipcode: z.string(),
    geo: z.object({
      lat: z.coerce.number(),
      lng: z.coerce.number(),
    }),
  }),
  phone: z.string(),
  website: z.string(),
  company: z.object({
    name: z.string(),
    catchPhrase: z.string(),
    bs: z.string(),
  }),
});

export type ApiUser = z.infer<typeof apiUserSchema>;

export type UserActivity = {
  totalPosts: number;
  completedTodos: number;
  pendingTodos: number;
};

export type EnrichedUser = ApiUser & {
  posts: ApiPost[];
  todos: ApiTodo[];
  activity: UserActivity;
};
