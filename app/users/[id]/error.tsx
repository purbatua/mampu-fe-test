'use client';

import { Container } from '@/components/ui/container';
import Link from 'next/link';
import { useEffect } from 'react';

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <Container>
      <div className="flex min-h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center justify-center space-y-4">
          <h1 className="text-lg font-bold text-red-700">
            Something went wrong.
          </h1>
          <p>Please try again</p>
          <Link
            href="/users"
            className="rounded-md bg-indigo-400 px-6 py-3 text-white"
          >
            Return to Users page
          </Link>
        </div>
      </div>
    </Container>
  );
}
