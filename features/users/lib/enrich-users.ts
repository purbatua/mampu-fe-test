import type { ApiPost } from '@/features/posts/schema/post';
import type { ApiTodo } from '@/features/todos/schema/todo';
import type { ApiUser, EnrichedUser } from '../schema/user';

type EnrichUsersParams = {
  users: ApiUser[];
  posts: ApiPost[];
  todos: ApiTodo[];
};

export type EnrichedUsersWithMetadata = {
  users: EnrichedUser[];
  metadata: {
    mostActivePostersTotal: number;
    // mostPendingTodosTotal: number;
    hasPendingTodosTotal: number;
    noCompletedTodosTotal: number;
  };
};

export const enrichUsers = ({
  users,
  posts,
  todos,
}: EnrichUsersParams): EnrichedUsersWithMetadata => {
  const metadata = {
    mostActivePostersTotal: 0,
    mostPendingTodosTotal: 0,
    hasPendingTodosTotal: 0,
    noCompletedTodosTotal: 0,
  };

  // Posts
  const postsByUserId = new Map<number, ApiPost[]>();
  for (const post of posts) {
    const current = postsByUserId.get(post.userId) ?? [];
    current.push(post);

    postsByUserId.set(post.userId, current);
  }

  // Todos
  const todosByUserId = new Map<number, ApiTodo[]>();
  for (const todo of todos) {
    const current = todosByUserId.get(todo.userId) ?? [];
    current.push(todo);

    todosByUserId.set(todo.userId, current);
  }

  const enrichedUsers = users.map((user) => {
    const userPosts = postsByUserId.get(user.id) ?? [];
    const userTodos = todosByUserId.get(user.id) ?? [];

    let completedTodos = 0;

    for (const todo of userTodos) {
      if (todo.completed) {
        completedTodos++;
      }
    }

    const pendingTodos = userTodos.length - completedTodos;

    if (userPosts.length >= 10) {
      metadata.mostActivePostersTotal++;
    }

    // if (pendingTodos >= 5) {
    //   metadata.mostPendingTodosTotal++;
    // }

    if (pendingTodos > 0) {
      metadata.hasPendingTodosTotal++;
    }

    if (completedTodos === 0) {
      metadata.noCompletedTodosTotal++;
    }

    return {
      ...user,
      posts: userPosts,
      todos: userTodos,
      activity: {
        totalPosts: userPosts.length,
        completedTodos,
        pendingTodos,
      },
    };
  });

  return {
    users: enrichedUsers,
    metadata,
  };
};
