import type { Metadata, ResolvingMetadata } from 'next';
import { SWRConfig } from 'swr';
import { getUserById } from '@/features/users/api/get-user';
import UserClient from '@/features/users/components/user-client';
import { notFound } from 'next/navigation';
import { FetchError } from '@/lib/fetcher';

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

  try {
    const user = await getUserById(id);

    if (!user) {
      notFound();
    }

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
  } catch (error) {
    if (
      error instanceof FetchError &&
      error.status === 404
    ) {
      notFound();
    }

    throw error;
  }
};

export default UserDetailPage;
