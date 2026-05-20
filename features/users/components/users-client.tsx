'use client';

import useSWR from 'swr';
import {
  useCallback,
  useMemo,
  useState,
  useEffect,
} from 'react';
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
import ActivityFilter, {
  type Filter,
} from './activity-filter';
import { EnrichedUsersWithMetadata } from '../lib/enrich-users';
import UserSort, { type SortOption } from './user-sort';
import useDebounce from '@/hooks/use-debounce';
import UsersClientSkeleton from './users-client-skeleton';

type UsersClientProps = {
  initialSort: string;
  initialSearch: string;
  initialFilter: string;
};

const UsersClient = ({
  initialSort,
  initialSearch,
  initialFilter,
}: UsersClientProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { data, isLoading, error } =
    useSWR<EnrichedUsersWithMetadata>('/users');

  const [prevInitialSearch, setPrevInitialSearch] =
    useState(initialSearch);
  const [searchValue, setSearchValue] =
    useState(initialSearch);

  // Sync searchValue when initialSearch changes (like when browser back/forward is pressed)
  if (initialSearch !== prevInitialSearch) {
    setPrevInitialSearch(initialSearch);
    setSearchValue(initialSearch);
  }

  const debouncedSearchValue = useDebounce(
    searchValue,
    400
  );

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

  // Update query parameter when debounced search value changes
  useEffect(() => {
    if (debouncedSearchValue !== initialSearch) {
      updateQueryParams('search', debouncedSearchValue);
    }
  }, [
    debouncedSearchValue,
    initialSearch,
    updateQueryParams,
  ]);

  const activityFilters = useMemo(
    () => [
      {
        key: 'all',
        label: 'All',
        sort: 'none',
        totalData: null,
      },
      {
        key: 'most-active',
        label: 'Most Active',
        sort: 'none',
        totalData:
          data?.metadata?.mostActivePostersTotal ?? 0,
      },
      {
        key: 'has-pending',
        label: 'Has Pending',
        sort: 'none',
        totalData:
          data?.metadata?.hasPendingTodosTotal ?? 0,
      },
      {
        key: 'no-completed',
        label: 'No Completed',
        sort: 'none',
        totalData:
          data?.metadata?.noCompletedTodosTotal ?? 0,
      },
    ],
    [data]
  );

  const activeFilter = useMemo(() => {
    return (
      activityFilters.find(
        (f) => f.key === initialFilter
      ) || activityFilters[0]
    );
  }, [initialFilter, activityFilters]);

  const handleActivityFilterChange = useCallback(
    (v: Filter) => {
      updateQueryParams('filter', v.key);
    },
    [updateQueryParams]
  );

  const handleSearchChange = useCallback((val: string) => {
    setSearchValue(val);
  }, []);

  const handleSortChange = useCallback(
    (val: SortOption) => {
      updateQueryParams('sort', val);
    },
    [updateQueryParams]
  );

  // Extract primary sort info for UI representation
  const primarySort = useMemo(() => {
    if (!initialSort || initialSort === 'none') {
      return { field: 'none', direction: 'none' };
    }
    const parts = initialSort.split(',');
    const first = parts[0]?.trim();
    if (!first) {
      return { field: 'none', direction: 'none' };
    }

    if (first === 'name' || first === 'nam') {
      return { field: 'name', direction: 'asc' };
    }
    if (first === '-name' || first === '-nam') {
      return { field: 'name', direction: 'desc' };
    }
    if (first === '-pending' || first === 'most-pending') {
      return { field: 'pending', direction: 'desc' };
    }
    if (first === 'pending' || first === 'least-pending') {
      return { field: 'pending', direction: 'asc' };
    }
    return { field: 'none', direction: 'none' };
  }, [initialSort]);

  const selectSortValue = useMemo(() => {
    if (primarySort.field === 'name') {
      return primarySort.direction === 'desc'
        ? '-name'
        : 'name';
    }
    if (primarySort.field === 'pending') {
      return primarySort.direction === 'desc'
        ? '-pending'
        : 'pending';
    }
    return 'none';
  }, [primarySort]);

  const items = useMemo(() => {
    if (!data?.users) return [];

    // 1. Search keyword filter
    let filtered = data.users;
    if (searchValue) {
      const keyword = searchValue.toLowerCase();
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(keyword) ||
          user.email.toLowerCase().includes(keyword)
      );
    }

    // 2. Activity filter
    if (initialFilter === 'most-active') {
      filtered = filtered.filter(
        (user) => user.activity.totalPosts >= 10
      );
    } else if (initialFilter === 'has-pending') {
      filtered = filtered.filter(
        (user) => user.activity.pendingTodos > 0
      );
    } else if (initialFilter === 'no-completed') {
      filtered = filtered.filter(
        (user) => user.activity.completedTodos === 0
      );
    }

    // 3. Sorting (comma-separated list of keys, e.g. "name,-pending" or "-nam,most-pending")
    if (!initialSort || initialSort === 'none')
      return filtered;

    const sortInstructions = initialSort
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (sortInstructions.length === 0) return filtered;

    return [...filtered].sort((a, b) => {
      for (const instruction of sortInstructions) {
        // Parse direction and field
        const isDesc = instruction.startsWith('-');
        const rawField = isDesc
          ? instruction.slice(1)
          : instruction;
        const field = rawField.toLowerCase();

        if (field === 'name' || field === 'nam') {
          const cmp = a.name.localeCompare(b.name);
          if (cmp !== 0) {
            return isDesc ? -cmp : cmp;
          }
        } else if (
          field === 'pending' ||
          field === 'most-pending' ||
          field === 'least-pending'
        ) {
          const isPendingDesc =
            field === 'most-pending' ||
            (field === 'pending' && isDesc);
          const valA = a.activity.pendingTodos;
          const valB = b.activity.pendingTodos;
          if (valA !== valB) {
            return isPendingDesc
              ? valB - valA
              : valA - valB;
          }
        }
      }
      // Secondary sorting default to Name ascending to maintain deterministic sort order
      return a.name.localeCompare(b.name);
    });
  }, [data, initialSort, searchValue, initialFilter]);

  if (isLoading) {
    return <UsersClientSkeleton />;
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
      <div className="my-4 grid grid-cols-1 space-y-2 md:grid-cols-6 md:gap-4">
        <SearchBox
          value={searchValue}
          onChange={handleSearchChange}
          className="md:col-span-2"
        />
        <ActivityFilter
          items={activityFilters}
          value={activeFilter}
          onChange={handleActivityFilterChange}
          className="md:col-span-3"
        />

        <UserSort
          value={selectSortValue}
          onChange={handleSortChange}
          className="md:col-span-1"
        />
      </div>
      <div className="overflow-hidden rounded-md border border-slate-300 shadow-xs">
        <div className="w-full overflow-x-auto">
          <Table className="bg-gray-50">
            <TableHeader className="bg-muted-foreground/15">
              <TableRow className="border-b border-slate-300">
                <TableHead scope="col">
                  <div className="flex items-center">
                    <span>Name</span>
                    <span className="inline pl-1 md:hidden">
                      & Email
                    </span>
                  </div>
                </TableHead>
                <TableHead
                  scope="col"
                  className="hidden md:table-cell"
                >
                  Email
                </TableHead>
                <TableHead scope="col">Website</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(items || []).length > 0 ? (
                items.map((user: EnrichedUser) => {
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
                          <p className="text-sm font-medium">
                            {user.name}
                          </p>
                        </div>
                        <p className="text-muted-foreground block text-sm md:hidden">
                          {user.email}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-indigo-500">{`${user.activity.totalPosts} posts • ${user.activity.completedTodos} completed • ${user.activity.pendingTodos} pending`}</p>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        {user.email}
                      </TableCell>
                      <TableCell>{user.website}</TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={3}>
                    <div className="flex min-h-40 w-full items-center justify-center">
                      <span className="block sm:inline">
                        No data available.
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </Container>
  );
};

export default UsersClient;
