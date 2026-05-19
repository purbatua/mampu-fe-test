import type { ApiPost } from '@/features/posts/schema/post';
import type { ApiTodo } from '@/features/todos/schema/todo';
import type { ApiUser, EnrichedUser } from '../schema/user';

type EnrichUsersParams = {
  users: ApiUser[];
  posts: ApiPost[];
  todos: ApiTodo[];
};

export const enrichUsers = ({
  users,
  posts,
  todos,
}: EnrichUsersParams): EnrichedUser[] => {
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

  return users.map((user) => {
    const userPosts = postsByUserId.get(user.id) ?? [];
    const userTodos = todosByUserId.get(user.id) ?? [];

    let completedTodos = 0;

    for (const todo of userTodos) {
      if (todo.completed) {
        completedTodos++;
      }
    }

    return {
      ...user,
      posts: userPosts,
      todos: userTodos,
      activity: {
        totalPosts: userPosts.length,
        completedTodos,
        pendingTodos: userTodos.length - completedTodos,
      },
    };
  });
};
