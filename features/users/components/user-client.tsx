'use client';

import { useParams, useRouter } from 'next/navigation';
import fetcher from '@/lib/fetcher';
import useSWR from 'swr';
import { ApiUser } from '../schema/user';
import { Container } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { ArrowLeftIcon } from 'lucide-react';

const UserClient = () => {
  const { id } = useParams() as { id?: string };
  const router = useRouter();

  const { data, isLoading, error } = useSWR<ApiUser | null>(
    `/users/${id}`,
    fetcher<ApiUser>
  );

  if (isLoading) {
    return (
      <Container>
        <div className="flex min-h-screen w-full items-center justify-center">
          <Spinner className="size-8" />
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <div className="flex min-h-screen w-full items-center justify-center">
          <div
            className="relative rounded border border-red-400 bg-red-100 px-4 py-3 text-red-700"
            role="alert"
          >
            <span className="block sm:inline">
              Something went wrong. Please try again.
            </span>
            <p>{error}</p>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container className="max-w-3xl">
      <nav>
        <button
          type="button"
          className="flex items-center gap-2 rounded bg-transparent p-2 text-base text-indigo-500"
          onClick={() => router.back()}
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Back</span>
        </button>
      </nav>

      <Card>
        <header className="mb-4">
          <h1 className="text-foreground font-semibold">
            {data?.name}
          </h1>
          <p>
            <small>@{data?.username}</small>
          </p>
        </header>

        {/* section:contact-information */}
        <section className="mb-4 border-t border-slate-400 pt-6">
          <h2 className="text-foreground font-semibold">
            Contact Information
          </h2>
          <div className="mb-1 grid grid-cols-1 space-y-1 md:mb-0 md:grid-cols-4 md:space-y-2">
            <p className="text-muted-foreground text-sm">
              Email
            </p>
            <p className="font-medium">{data?.email}</p>
          </div>
          <div className="mb-1 grid grid-cols-1 space-y-1 md:mb-0 md:grid-cols-4 md:space-y-2">
            <p className="text-muted-foreground text-sm">
              Phone
            </p>
            <p className="font-medium">{data?.phone}</p>
          </div>
          <div className="mb-1 grid grid-cols-1 space-y-1 md:mb-0 md:grid-cols-4 md:space-y-2">
            <p className="text-muted-foreground text-sm">
              Website
            </p>
            <p className="font-medium">{data?.website}</p>
          </div>
        </section>

        {/* section:company */}
        <section className="mb-4 border-t border-slate-400 pt-6">
          <h2 className="text-foreground font-semibold">
            Company
          </h2>
          <div className="space-y-2">
            <p className="font-medium">
              {data?.company?.name}
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-normal italic">
              {data?.company?.catchPhrase}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-normal">
              {data?.company?.bs}
            </p>
          </div>
        </section>

        {/* section:address */}
        <section className="mb-4 border-t border-slate-400 pt-6">
          <h2 className="text-foreground font-semibold">
            Address
          </h2>
          <div className="space-y-2">
            <p className="font-medium">
              {data?.address.street}, {data?.address.suite}
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-medium">
              {data?.address.city}, {data?.address.zipcode}
            </p>
          </div>
        </section>

        {/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
      </Card>
    </Container>
  );
};

export default UserClient;
