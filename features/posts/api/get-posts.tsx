import { z } from 'zod';

import fetcher from '@/lib/fetcher';
import {
  apiPostSchema,
  type ApiPost,
} from '../schema/post';

const apiPostsSchema = z.array(apiPostSchema);

export const getPosts = async (): Promise<ApiPost[]> => {
  const data = await fetcher('/Posts');

  return apiPostsSchema.parse(data);
};
