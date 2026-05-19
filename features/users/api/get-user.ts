import fetcher from '@/lib/fetcher';
import {
  apiUserSchema,
  type ApiUser,
} from '../schema/user';

export const getUserById = async (
  id: string
): Promise<ApiUser> => {
  const data = await fetcher(`/users/${id}`);

  return apiUserSchema.parse(data);
};
