'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import fetcher from '@/lib/fetcher';
import useSWR from 'swr';
import { ApiUser } from '../schema/user';
import { ApiPost } from '@/features/posts/schema/post';
import { ApiTodo } from '@/features/todos/schema/todo';
import { Container } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import {
  ArrowLeftIcon,
  CircleCheckIcon,
  CircleIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import UserClientSkeleton from './user-client-skeleton';

const UserClient = () => {
  const { id } = useParams() as { id?: string };
  const router = useRouter();
  const [expandedTodos, setExpandedTodos] = useState(false);
  const [expandedPosts, setExpandedPosts] = useState(false);

  const { data, isLoading, error } = useSWR<ApiUser | null>(
    `/users/${id}`,
    fetcher
  );
  const {
    data: posts,
    isLoading: isLoadingPosts,
    error: errorPosts,
  } = useSWR<ApiPost[] | null>(
    `/posts?userId=${id}`,
    fetcher
  );
  const {
    data: todos,
    isLoading: isLoadingTodos,
    error: errorTodos,
  } = useSWR<ApiTodo[] | null>(
    `/todos?userId=${id}`,
    fetcher
  );

  if (isLoading) {
    return <UserClientSkeleton />;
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
            <p>{error instanceof Error ? error.message : String(error)}</p>
          </div>
        </div>
      </Container>
    );
  }

  if (!data) {
    return (
      <Container>
        <div className="flex min-h-screen w-full items-center justify-center">
          <div
            className="relative rounded border border-yellow-400 bg-yellow-100 px-4 py-3 text-yellow-700"
            role="alert"
          >
            <span className="block sm:inline">
              User not found.
            </span>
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

      <div className="my-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* section:posts */}
        <Card>
          <h2 className="text-foreground mb-2 flex items-start font-semibold">
            <span>Posts</span> &nbsp;
            <span className="inline-block rounded-full border border-transparent bg-slate-300 px-1.5 py-1 text-xs text-slate-900">
              {(posts || []).length}
            </span>
          </h2>

          {isLoadingPosts && (
            <div className="flex w-full items-center justify-center">
              <Spinner className="size-4" />
            </div>
          )}

          {errorPosts && (
            <div className="flex w-full items-center justify-center">
              <div
                className="relative rounded border border-red-400 bg-red-100 px-4 py-3 text-red-700"
                role="alert"
              >
                <span className="block sm:inline">
                  Something went wrong. Please try again.
                </span>
              </div>
            </div>
          )}

          <ul className="list-disc space-y-1 px-4">
            {(posts || [])
              .slice(0, 6)
              .map((post: ApiPost) => (
                <li key={post.id}>
                  <p className="line-clamp-1 font-medium">
                    {post.title}
                  </p>
                </li>
              ))}

            {/* expanded posts */}
            {expandedPosts &&
              (posts || [])
                .slice(7)
                .map((post: ApiPost) => (
                  <li key={post.id}>
                    <p className="line-clamp-1 font-medium">
                      {post.title}
                    </p>
                  </li>
                ))}
          </ul>

          <div
            className={cn(
              'my-4 flex w-full justify-center',
              expandedPosts && 'hidden'
            )}
          >
            <button
              type="button"
              className="mx-auto cursor-pointer rounded-sm bg-slate-200 px-4 py-1.5 text-xs shadow-sm"
              aria-expanded={expandedPosts}
              aria-label={
                expandedPosts
                  ? 'Collapse user posts'
                  : 'Expand user posts'
              }
              onClick={() => setExpandedPosts(true)}
            >
              {(posts || []).length - 6} more posts
            </button>
          </div>
        </Card>

        {/* section:todos */}
        <Card>
          <h2 className="text-foreground mb-2 flex items-start font-semibold">
            <span>Todos</span> &nbsp;
            <span className="inline-block rounded-full border border-transparent bg-slate-300 px-1.5 py-1 text-xs text-slate-900">
              {(todos || []).length}
            </span>
          </h2>

          {isLoadingTodos && (
            <div className="flex w-full items-center justify-center">
              <Spinner className="size-4" />
            </div>
          )}

          {errorTodos && (
            <div className="flex w-full items-center justify-center">
              <div
                className="relative rounded border border-red-400 bg-red-100 px-4 py-3 text-red-700"
                role="alert"
              >
                <span className="block sm:inline">
                  Something went wrong. Please try again.
                </span>
              </div>
            </div>
          )}

          <ul className="space-y-1">
            {(todos || [])
              .slice(0, 6)
              .map((todo: ApiTodo) => (
                <li
                  key={todo.id}
                  className="flex items-start space-x-2"
                >
                  <div className="h-6 w-6">
                    {todo.completed ? (
                      <CircleCheckIcon className="h-4 w-4 text-green-400" />
                    ) : (
                      <CircleIcon className="h-4 w-4 text-amber-400" />
                    )}
                  </div>
                  <p
                    className={cn(
                      'm-0 line-clamp-2 p-0',
                      todo.completed
                        ? 'text-muted-foreground line-through'
                        : ''
                    )}
                  >
                    {todo.title}
                  </p>
                </li>
              ))}

            {/* expanded todos */}
            {expandedTodos &&
              (todos || [])
                .slice(7)
                .map((todo: ApiTodo) => (
                  <li
                    key={todo.id}
                    className="flex items-start space-x-2"
                  >
                    <div className="h-6 w-6">
                      {todo.completed ? (
                        <CircleCheckIcon className="h-4 w-4 text-green-400" />
                      ) : (
                        <CircleIcon className="h-4 w-4 text-amber-400" />
                      )}
                    </div>
                    <p
                      className={cn(
                        'm-0 line-clamp-2 p-0',
                        todo.completed
                          ? 'text-muted-foreground line-through'
                          : ''
                      )}
                    >
                      {todo.title}
                    </p>
                  </li>
                ))}
          </ul>
          <div
            className={cn(
              'my-4 flex w-full justify-center',
              expandedTodos && 'hidden'
            )}
          >
            <button
              type="button"
              className="mx-auto cursor-pointer rounded-sm bg-slate-200 px-4 py-1.5 text-xs shadow-sm"
              aria-expanded={expandedTodos}
              aria-label={
                expandedTodos
                  ? 'Collapse user todos'
                  : 'Expand user todos'
              }
              onClick={() => setExpandedTodos(true)}
            >
              {(todos || []).length - 6} more todos
            </button>
          </div>
        </Card>
      </div>
    </Container>
  );
};

export default UserClient;
