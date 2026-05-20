import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import useSWR from 'swr';
import UsersClient from './users-client';

jest.mock('swr');

let currentUrl = '/users';
const listeners = new Set<() => void>();

const mockPush = (url: string) => {
  currentUrl = url;
  listeners.forEach((l) => l());
};

jest.mock('next/navigation', () => {
  return {
    useRouter: () => ({
      push: mockPush,
    }),
    usePathname: () => {
      const url = new URL(currentUrl, 'http://localhost');
      return url.pathname;
    },
    useSearchParams: () => {
      const url = new URL(currentUrl, 'http://localhost');
      return url.searchParams;
    },
  };
});

const mockUseSWR = useSWR as jest.Mock;

const mockUsers = [
  {
    id: 1,
    name: 'Ervin Howell',
    email: 'ervin@mail.com',
    website: 'ervin.dev',
    activity: {
      totalPosts: 10,
      completedTodos: 5,
      pendingTodos: 3,
    },
  },
  {
    id: 2,
    name: 'Chelsey Dietrich',
    email: 'chelsey@mail.com',
    website: 'chelsey.dev',
    activity: {
      totalPosts: 2,
      completedTodos: 0,
      pendingTodos: 8,
    },
  },
];

const TestWrapper = () => {
  const [, setTick] = React.useState(0);
  React.useEffect(() => {
    const listener = () => setTick((t) => t + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const searchParams = new URL(
    currentUrl,
    'http://localhost'
  ).searchParams;
  return (
    <UsersClient
      initialSearch={searchParams.get('search') || ''}
      initialSort={searchParams.get('sort') || 'none'}
      initialFilter={searchParams.get('filter') || 'all'}
    />
  );
};

describe('UsersClient', () => {
  beforeEach(() => {
    currentUrl = '/users';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders users with derived activity signals', () => {
    mockUseSWR.mockReturnValue({
      data: {
        users: mockUsers,
        metadata: {
          mostActivePostersTotal: 1,
          hasPendingTodosTotal: 2,
          noCompletedTodosTotal: 1,
        },
      },
      isLoading: false,
      error: null,
    });

    render(<TestWrapper />);

    expect(
      screen.getByText('Ervin Howell')
    ).toBeInTheDocument();

    expect(
      screen.getByText(/10 posts/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/3 pending/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText('Chelsey Dietrich')
    ).toBeInTheDocument();
  });

  it('filters users by search', async () => {
    const user = userEvent.setup();

    mockUseSWR.mockReturnValue({
      data: {
        users: mockUsers,
        metadata: {
          mostActivePostersTotal: 1,
          hasPendingTodosTotal: 2,
          noCompletedTodosTotal: 1,
        },
      },
      isLoading: false,
      error: null,
    });

    render(<TestWrapper />);

    const searchInput = screen.getByRole('textbox');

    await user.type(searchInput, 'ervin');

    expect(
      screen.getByText('Ervin Howell')
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Chelsey Dietrich')
    ).not.toBeInTheDocument();
  });

  it('sorts users by most pending todos', async () => {
    const user = userEvent.setup();

    mockUseSWR.mockReturnValue({
      data: {
        users: mockUsers,
        metadata: {
          mostActivePostersTotal: 1,
          hasPendingTodosTotal: 2,
          noCompletedTodosTotal: 1,
        },
      },
      isLoading: false,
      error: null,
    });

    render(<TestWrapper />);

    const select = screen.getByRole('combobox');

    await user.selectOptions(select, '-pending');

    const rows = screen.getAllByTestId('user-row');

    expect(rows[0]).toHaveTextContent('Chelsey Dietrich');

    expect(rows[1]).toHaveTextContent('Ervin Howell');
  });

  it('shows empty state when no users match search', async () => {
    const user = userEvent.setup();

    mockUseSWR.mockReturnValue({
      data: {
        users: mockUsers,
        metadata: {
          mostActivePostersTotal: 1,
          hasPendingTodosTotal: 2,
          noCompletedTodosTotal: 1,
        },
      },
      isLoading: false,
      error: null,
    });

    render(<TestWrapper />);

    const searchInput = screen.getByRole('textbox');

    await user.type(searchInput, 'zzzzzz');

    expect(
      screen.getByText(/no users found/i)
    ).toBeInTheDocument();
  });

  it('shows error state', () => {
    mockUseSWR.mockReturnValue({
      data: undefined,
      isLoading: false,
      error: new Error('Failed to load users'),
    });

    render(<TestWrapper />);

    expect(
      screen.getByText(/failed to load users/i)
    ).toBeInTheDocument();
  });

  it('shows loading state', () => {
    mockUseSWR.mockReturnValue({
      data: undefined,
      isLoading: true,
      error: null,
    });

    render(<TestWrapper />);

    expect(
      screen.getByTestId('users-loading')
    ).toBeInTheDocument();
  });
});
