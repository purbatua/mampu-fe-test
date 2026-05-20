'use client';

import { ComponentProps, useState } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type SearchBoxProps = Omit<
  ComponentProps<'input'>,
  'value' | 'onChange'
> & {
  value: string;
  onChange: (value: string) => void;
};

const SearchBox = ({
  className,
  value,
  onChange,
  ...props
}: SearchBoxProps) => {
  const [isFocused, setIsFocused] = useState(false);

  const clearSearch = () => {
    onChange('');
  };

  return (
    <div className={cn('w-full', className)}>
      <label htmlFor="search-users" className="sr-only">
        Search users
      </label>
      <div
        className={`relative flex items-center rounded-md border border-gray-300 bg-gray-100 transition-all duration-200 focus-within:border-transparent focus-within:ring-2 focus-within:ring-blue-500 ${isFocused ? 'shadow-md' : 'shadow-sm'}`}
      >
        {/* search-icon */}
        <div className="pl-4 text-gray-500">
          <Search className="h-5 w-5" />
        </div>

        {/* input:text */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Cari user berdasarkan nama atau email..."
          className="flex-1 bg-transparent px-3 py-2.5 text-sm text-gray-900 placeholder-gray-500 focus:outline-none"
          {...props}
        />

        {/* clear-button */}
        {value && (
          <button
            type="button"
            onClick={clearSearch}
            className="cursor-pointer pr-4 text-gray-400 transition-colors hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBox;
