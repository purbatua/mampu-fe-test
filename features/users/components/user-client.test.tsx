import React from 'react';
import { render, screen } from '@testing-library/react';
import useSWR from 'swr';
import UserClient from './user-client';

jest.mock('swr');
const mockUseSWR = useSWR as jest.Mock;

jest.mock('next/navigation', () => ({
  useParams: () => ({ id: '1' }),
  useRouter: () => ({
    back: jest.fn(),
  }),
}));

const mockUser = {
  id: 1,
  name: 'Ervin Howell',
  username: 'Antonette',
  email: 'ervin@mail.com',
  phone: '010-692-6593',
  website: 'ervin.dev',
  company: {
    name: 'Deckow-Crist',
    catchPhrase: 'Proactive didactic contingency',
    bs: 'synergize scalable supply-chains',
  },
  address: {
    street: 'Victor Plains',
    suite: 'Suite 879',
    city: 'Wisokyburgh',
    zipcode: '90566-7771',
  },
  posts: [
    {
      id: 1,
      title: 'First Post',
      body: 'Lorem ipsum dolor sit amet.',
    },
    {
      id: 2,
      title: 'Second Post',
      body: 'Another post body.',
    },
  ],
  todos: [
    {
      id: 1,
      title: 'Completed Todo',
      completed: true,
    },
    {
      id: 2,
      title: 'Pending Todo',
      completed: false,
    },
  ],
};

describe('UserClient', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders user details', () => {
    mockUseSWR.mockImplementation((key: string) => {
      if (key.startsWith('/users/')) {
        return { data: mockUser, isLoading: false, error: null };
      }
      if (key.startsWith('/posts')) {
        return { data: mockUser.posts, isLoading: false, error: null };
      }
      if (key.startsWith('/todos')) {
        return { data: mockUser.todos, isLoading: false, error: null };
      }
      return { data: null, isLoading: false, error: null };
    });

    render(<UserClient />);

    expect(
      screen.getByText('Ervin Howell')
    ).toBeInTheDocument();

    expect(
      screen.getByText('@Antonette')
    ).toBeInTheDocument();

    expect(
      screen.getByText('ervin@mail.com')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Deckow-Crist')
    ).toBeInTheDocument();
  });

  it('renders posts section', () => {
    mockUseSWR.mockImplementation((key: string) => {
      if (key.startsWith('/users/')) {
        return { data: mockUser, isLoading: false, error: null };
      }
      if (key.startsWith('/posts')) {
        return { data: mockUser.posts, isLoading: false, error: null };
      }
      if (key.startsWith('/todos')) {
        return { data: mockUser.todos, isLoading: false, error: null };
      }
      return { data: null, isLoading: false, error: null };
    });

    render(<UserClient />);

    expect(screen.getByText('Posts')).toBeInTheDocument();

    expect(
      screen.getByText('First Post')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Second Post')
    ).toBeInTheDocument();
  });

  it('renders todos section', () => {
    mockUseSWR.mockImplementation((key: string) => {
      if (key.startsWith('/users/')) {
        return { data: mockUser, isLoading: false, error: null };
      }
      if (key.startsWith('/posts')) {
        return { data: mockUser.posts, isLoading: false, error: null };
      }
      if (key.startsWith('/todos')) {
        return { data: mockUser.todos, isLoading: false, error: null };
      }
      return { data: null, isLoading: false, error: null };
    });

    render(<UserClient />);

    expect(screen.getByText('Todos')).toBeInTheDocument();

    expect(
      screen.getByText('Completed Todo')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Pending Todo')
    ).toBeInTheDocument();
  });

  it('shows loading state', () => {
    mockUseSWR.mockImplementation(() => {
      return { data: undefined, isLoading: true, error: null };
    });

    render(<UserClient />);

    expect(
      screen.getByTestId('user-details-loading')
    ).toBeInTheDocument();
  });

  it('shows error state', () => {
    mockUseSWR.mockImplementation((key: string) => {
      if (key.startsWith('/users/')) {
        return { data: undefined, isLoading: false, error: new Error('Failed to load user') };
      }
      return { data: undefined, isLoading: false, error: null };
    });

    render(<UserClient />);

    expect(
      screen.getByText(/failed to load user/i)
    ).toBeInTheDocument();
  });

  it('shows invalid user state', () => {
    mockUseSWR.mockImplementation((key: string) => {
      if (key.startsWith('/users/')) {
        return { data: null, isLoading: false, error: null };
      }
      return { data: null, isLoading: false, error: null };
    });

    render(<UserClient />);

    expect(
      screen.getByText(/user not found/i)
    ).toBeInTheDocument();
  });
});
