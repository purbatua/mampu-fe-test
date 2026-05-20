import { Container } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeftIcon } from 'lucide-react';

export const UserClientSkeleton = () => {
  return (
    <Container className="max-w-3xl">
      <div data-testid="user-details-loading">
        {/* navigation */}
        <nav>
        <div className="flex items-center gap-2 p-2 text-base text-gray-400">
          <ArrowLeftIcon className="h-4 w-4" />
          <span>Back</span>
        </div>
      </nav>

      {/* section:user-info-card */}
      <Card>
        <header className="mb-4 space-y-2">
          <Skeleton className="h-7 w-1/3 min-w-[150px]" />
          <Skeleton className="h-4 w-1/4 min-w-[100px]" />
        </header>

        {/* section:contact */}
        <section className="mb-4 space-y-4 border-t border-slate-300 pt-6">
          <h2 className="text-foreground font-semibold">
            Contact Information
          </h2>
          <div className="space-y-3">
            <div className="grid grid-cols-1 items-center md:grid-cols-4">
              <p className="text-muted-foreground text-sm">
                Email
              </p>
              <Skeleton className="h-4 w-3/4 min-w-[180px] md:col-span-3" />
            </div>
            <div className="grid grid-cols-1 items-center md:grid-cols-4">
              <p className="text-muted-foreground text-sm">
                Phone
              </p>
              <Skeleton className="h-4 w-2/3 min-w-[150px] md:col-span-3" />
            </div>
            <div className="grid grid-cols-1 items-center md:grid-cols-4">
              <p className="text-muted-foreground text-sm">
                Website
              </p>
              <Skeleton className="h-4 w-1/2 min-w-[120px] md:col-span-3" />
            </div>
          </div>
        </section>

        {/* section:company */}
        <section className="mb-4 space-y-4 border-t border-slate-300 pt-6">
          <h2 className="text-foreground font-semibold">
            Company
          </h2>
          <div className="space-y-2.5">
            <Skeleton className="h-5 w-1/2 min-w-[200px]" />
            <Skeleton className="h-4 w-3/4 min-w-[250px] italic" />
            <Skeleton className="h-4 w-1/3 min-w-[150px]" />
          </div>
        </section>

        {/* section:address */}
        <section className="mb-4 space-y-4 border-t border-slate-300 pt-6">
          <h2 className="text-foreground font-semibold">
            Address
          </h2>
          <div className="space-y-2.5">
            <Skeleton className="h-5 w-2/3 min-w-[220px]" />
            <Skeleton className="h-5 w-1/2 min-w-[180px]" />
          </div>
        </section>
      </Card>

      {/* section:posts-and-todos */}
      <div className="my-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* section:posts-card */}
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-foreground flex items-center gap-2 font-semibold">
              <span>Posts</span>
              <Skeleton className="h-5 w-8 rounded-full" />
            </h2>
          </div>
          <ul className="list-disc space-y-3 px-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <li key={i}>
                <Skeleton className="h-4 w-full" />
              </li>
            ))}
          </ul>
        </Card>

        {/* section:todos-card */}
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-foreground flex items-center gap-2 font-semibold">
              <span>Todos</span>
              <Skeleton className="h-5 w-8 rounded-full" />
            </h2>
          </div>
          <ul className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <li
                key={i}
                className="flex items-center space-x-3"
              >
                <Skeleton className="h-5 w-5 shrink-0 rounded-full" />
                <Skeleton className="h-4 w-full" />
              </li>
            ))}
          </ul>
        </Card>
      </div>
      </div>
    </Container>
  );
};

export default UserClientSkeleton;
