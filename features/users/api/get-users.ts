import { z } from 'zod';

import fetcher from '@/lib/fetcher';
import { apiUserSchema, type ApiUser } from '../model/user';

const apiUsersSchema = z.array(apiUserSchema);

export const getUsers = async (): Promise<ApiUser[]> => {
  const data = await fetcher('/users');

  return apiUsersSchema.parse(data);
};
