import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const Table = ({
  className,
  ...props
}: ComponentProps<'table'>) => {
  return (
    <table
      className={cn(
        'w-full caption-bottom text-sm',
        className
      )}
      {...props}
    />
  );
};

export const TableHeader = ({
  className,
  ...props
}: ComponentProps<'thead'>) => {
  return (
    <thead
      className={cn('bg-muted/50 border-b', className)}
      {...props}
    />
  );
};

export const TableBody = ({
  className,
  ...props
}: ComponentProps<'tbody'>) => {
  return (
    <thead
      className={cn(
        '[&_tr:last-child]:border-0',
        className
      )}
      {...props}
    />
  );
};

export const TableRow = ({
  className,
  ...props
}: ComponentProps<'tr'>) => {
  return (
    <tr
      className={cn(
        'hover:bg-muted-foreground/10 border-b border-slate-300 transition-colors',
        className
      )}
      {...props}
    />
  );
};

export const TableHead = ({
  className,
  ...props
}: ComponentProps<'th'>) => {
  return (
    <th
      className={cn(
        'h-12 px-4 text-left align-middle font-bold',
        className
      )}
      {...props}
    />
  );
};

export const TableCell = ({
  className,
  ...props
}: ComponentProps<'td'>) => {
  return (
    <td
      className={cn('p-4 align-middle', className)}
      {...props}
    />
  );
};
