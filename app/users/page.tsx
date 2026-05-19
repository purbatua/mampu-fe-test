import { SWRConfig } from 'swr';
import { getUsers } from '@/features/users/api/get-users';
import { getPosts } from '@/features/posts/api/get-posts';
import { getTodos } from '@/features/todos/api/get-todos';
import { enrichUsers } from '@/features/users/lib/enrich-users';
import UsersClient from '@/features/users/components/users-client';

type PageProps = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

const UsersPage = async ({ searchParams }: PageProps) => {
  const resolvedParams = await searchParams;
  const search = (resolvedParams.search as string) || '';
  const sort = (resolvedParams.sort as string) || 'none';

  const [users, posts, todos] = await Promise.all([
    getUsers(),
    getPosts(),
    getTodos(),
  ]);
  const enrichedUsers = enrichUsers({
    users,
    posts,
    todos,
  });

  console.log(enrichUsers);

  // const usersPromise = getUsers();

  return (
    <SWRConfig
      value={{
        fallback: {
          '/users': enrichedUsers,
        },
      }}
    >
      <UsersClient
        initialSearch={search}
        initialSort={sort}
      />

      {/* <pre>{JSON.stringify(enrichUsers, null, 2)}</pre> */}
    </SWRConfig>
  );
};

export default UsersPage;
