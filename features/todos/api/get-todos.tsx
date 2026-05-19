import { z } from 'zod';

import fetcher from '@/lib/fetcher';
import {
  apiTodoSchema,
  type ApiTodo,
} from '../schema/todo';

const apiTodosSchema = z.array(apiTodoSchema);

export const getTodos = async (): Promise<ApiTodo[]> => {
  const data = await fetcher('/todos');

  return apiTodosSchema.parse(data);
};
