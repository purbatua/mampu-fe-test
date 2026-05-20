import { Container } from '@/components/ui/container';
import Link from 'next/link';

export default function NotFound() {
  return (
    <Container>
      <div className="flex min-h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center justify-center space-y-4">
          <h1 className="text-lg font-bold">Not Found</h1>
          <p>Could not find requested resource</p>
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
