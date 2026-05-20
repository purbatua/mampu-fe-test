import { cn } from '@/lib/utils';

import type { ComponentProps } from 'react';

type SkeletonProps = ComponentProps<'div'>;

export const Skeleton = ({
  className,
  ...props
}: SkeletonProps) => {
  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-gray-200',
        className
      )}
      {...props}
    />
  );
};
