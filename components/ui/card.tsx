import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const Card = ({
  className,
  ...props
}: ComponentProps<'div'>) => {
  return (
    <div
      className={cn(
        [
          'rounded-md',
          'border border-slate-400',
          'bg-white',
          'p-6',
          'shadow-md',
        ],
        className
      )}
      {...props}
    />
  );
};
