'use client';

import useSWR from 'swr';
import { ChangeEvent, useCallback, useMemo } from 'react';
import {
  useRouter,
  usePathname,
  useSearchParams,
} from 'next/navigation';
import {
  ArrowUpDownIcon,
  ArrowUpZAIcon,
  ArrowDownZAIcon,
} from 'lucide-react';
import { Container } from '@/components/ui/container';
import { EnrichedUser } from '@/features/users/schema/user';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table';
import { Spinner } from '@/components/ui/spinner';
import SearchBox from './search-box';

type UserClientProps = {
  initialSort: string;
  initialSearch: string;
};

const UsersClient = ({
  initialSort,
  initialSearch,
}: UserClientProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { data, isLoading, error } =
    useSWR<EnrichedUser[]>('/users');

  const updateQueryParams = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(
        searchParams.toString()
      );

      if (
        value &&
        value !== 'none' &&
        value.trim() !== ''
      ) {
        params.set(key, value);
      } else {
        params.delete(key);
      }

      router.push(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams]
  );

  const handleSortToggle = () => {
    let nextSort = 'asc';
    if (initialSort === 'asc') nextSort = 'desc';
    else if (initialSort === 'desc') nextSort = 'none';

    updateQueryParams('sort', nextSort);
  };

  const handleSearchChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    updateQueryParams('search', e.target.value);
  };

  const items = useMemo(() => {
    if (!data) return [];

    // search filter
    let filtered = data;
    if (initialSearch) {
      const keyword = initialSearch.toLowerCase();
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(keyword) ||
          user.email.toLowerCase().includes(keyword)
      );
    }

    // sort
    if (initialSort === 'none') return filtered;

    if (initialSort === 'asc') {
      return [...filtered].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (initialSort === 'desc') {
      return [...filtered].sort((a, b) =>
        b.name.localeCompare(a.name)
      );
    }

    return filtered;
  }, [data, initialSort, initialSearch]);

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
    <Container>
      <div className="my-4 flex items-center justify-end">
        <SearchBox
          defaultValue={initialSearch}
          onChange={handleSearchChange}
        />
      </div>
      <div className="overflow-hidden rounded-md border border-slate-300 shadow-xs">
        <div className="w-full overflow-x-auto">
          <Table className="bg-gray-50">
            <TableHeader className="bg-muted-foreground/15">
              <TableRow>
                <TableHead
                  onClick={handleSortToggle}
                  className="cursor-pointer"
                >
                  <div className="flex items-center">
                    <span>Name</span>
                    <span className="inline pl-1 md:hidden">
                      & Email
                    </span>
                    {initialSort === 'asc' ? (
                      <ArrowDownZAIcon className="w-3.h-3.5 mx-1 h-3.5 text-indigo-500" />
                    ) : initialSort === 'desc' ? (
                      <ArrowUpZAIcon className="w-3.h-3.5 mx-1 h-3.5 text-indigo-500" />
                    ) : (
                      <ArrowUpDownIcon className="w-3.h-3.5 mx-1 h-3.5 text-slate-700 opacity-50" />
                    )}
                  </div>
                </TableHead>
                <TableHead className="hidden md:table-cell">
                  Email
                </TableHead>
                <TableHead>Website</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(items || []).map(
                (user: EnrichedUser, idx) => {
                  return (
                    <TableRow
                      key={user.id}
                      onClick={() =>
                        router.push(`/users/${user.id}`)
                      }
                      className="cursor-pointer"
                    >
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          {/* <span className="inline-block size-2 rounded-full bg-indigo-400" /> */}
                          <p className="text-sm font-medium">
                            {user.name}
                          </p>
                        </div>
                        <p className="text-muted-foreground block text-sm md:hidden">
                          {user.email}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-indigo-500">{`${user.activity.completedTodos} posts • ${user.activity.completedTodos} completed • ${user.activity.pendingTodos} pending`}</p>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        {user.email}
                      </TableCell>
                      <TableCell>{user.website}</TableCell>
                    </TableRow>
                  );
                }
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* <pre>{JSON.stringify(data, null, 2)}</pre> */}
    </Container>
  );
};

export default UsersClient;
