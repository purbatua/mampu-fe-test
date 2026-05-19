import { SWRConfig } from 'swr';
import { getUsers } from '@/features/users/api/get-users';
import UsersClient from '@/features/users/components/users-client';

type PageProps = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

const UsersPage = async ({ searchParams }: PageProps) => {
  const usersPromise = getUsers();
  const resolvedParams = await searchParams;
  const search = (resolvedParams.search as string) || '';
  const sort = (resolvedParams.sort as string) || 'none';

  return (
    <SWRConfig
      value={{
        fallback: {
          '/users': usersPromise,
        },
      }}
    >
      <UsersClient
        initialSearch={search}
        initialSort={sort}
      />
    </SWRConfig>
  );
};

export default UsersPage;
