import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

export type SortOption =
  | 'none'
  | 'name'
  | '-name'
  | '-pending'
  | 'pending';

type UsersSortSelectProps = {
  value?: SortOption;
  onChange: (value: SortOption) => void;
  className?: string;
};

const UsersSortSelect = ({
  value,
  onChange,
  className,
}: UsersSortSelectProps) => {
  return (
    <div className={cn('w-full', className)}>
      <label htmlFor="sort-users" className="sr-only">
        Sort users
      </label>
      <div
        className={cn([
          'relative flex items-center',
          'rounded-md border border-gray-300',
          'bg-gray-100 shadow-sm',
          'transition-all duration-200',
          'focus-within:border-transparent',
          'focus-within:ring-2',
          'focus-within:ring-blue-500',
        ])}
      >
        <select
          value={value}
          onChange={(event) =>
            onChange(event.target.value as SortOption)
          }
          className={cn([
            'w-full appearance-none',
            'bg-transparent',
            'px-3 py-2.5 pr-10',
            'text-sm text-gray-900',
            'focus:outline-none',
          ])}
        >
          <option value="none">Sort by...</option>
          <option value="name">Name A-Z</option>
          <option value="-name">Name Z-A</option>
          <option value="-pending">Most Pending</option>
          <option value="pending">Least Pending</option>
        </select>

        <div className="pointer-events-none pr-4 text-gray-500">
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
};

export default UsersSortSelect;
