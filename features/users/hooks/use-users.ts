import useSWR from 'swr';
import fetcher from '@/lib/fetcher';

export const useUsers = () => {
  const { data, error, isLoading } = useSWR(
    `/users`,
    fetcher
  );

  return {
    user: data,
    isLoading,
    isError: error,
  };
};
