import { Container } from '@/components/ui/container';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table';

export const UsersClientSkeleton = () => {
  const skeletonRows = Array.from({ length: 8 });

  return (
    <Container>
      {/* section:search-filter-and-sort */}
      <div
        data-testid="users-loading"
        className="my-4 grid grid-cols-1 items-center space-y-2 md:grid-cols-6 md:gap-4"
      >
        <div className="md:col-span-2">
          <Skeleton className="h-11 w-full rounded-md" />
        </div>

        <div className="md:col-span-3">
          <Skeleton className="h-11 w-full rounded-md" />
        </div>

        <div className="md:col-span-1">
          <Skeleton className="h-11 w-full rounded-md" />
        </div>
      </div>

      {/* content:table */}
      <div className="overflow-hidden rounded-md border border-slate-300 shadow-xs">
        <div className="w-full overflow-x-auto">
          <Table className="bg-gray-50">
            <TableHeader className="bg-muted-foreground/15">
              <TableRow>
                <TableHead>
                  <div className="flex items-center">
                    <span>Name</span>
                    <span className="inline pl-1 md:hidden">
                      & Email
                    </span>
                  </div>
                </TableHead>
                <TableHead className="hidden md:table-cell">
                  Email
                </TableHead>
                <TableHead>Website</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {skeletonRows.map((_, index) => (
                <TableRow key={index}>
                  <TableCell className="py-3">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-1/3 min-w-[120px]" />
                      <Skeleton className="h-3 w-1/2 min-w-[200px]" />
                    </div>
                  </TableCell>
                  <TableCell className="hidden py-3 md:table-cell">
                    <Skeleton className="h-4 w-3/4 min-w-[150px]" />
                  </TableCell>
                  <TableCell className="py-3">
                    <Skeleton className="h-4 w-1/2 min-w-[80px]" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Container>
  );
};

export default UsersClientSkeleton;
