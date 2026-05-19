import type { Metadata, ResolvingMetadata } from 'next';
import { SWRConfig } from 'swr';
import { getUserById } from '@/features/users/api/get-user';
import UserClient from '@/features/users/components/user-client';

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const user = await getUserById(id);

    if (!user) {
      throw new Error('User not found');
    }

    return {
      title: `${user.name} | Users`,
      description: user.company.catchPhrase,
    };
  } catch {
    return {
      title: 'User Not Found',
    };
  }
}

const UserDetailPage = async ({ params }: PageProps) => {
  const { id } = await params;
  const user = await getUserById(id);

  return (
    <SWRConfig
      value={{
        fallback: {
          [`/users/${id}`]: user,
        },
      }}
    >
      <UserClient />
    </SWRConfig>
  );
};

export default UserDetailPage;
