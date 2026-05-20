import { cn } from '@/lib/utils';

export type Filter = {
  key: string;
  label: string;
  sort: string | null;
  // is_active: boolean;
  totalData?: number | null;
};

type ActivityFilterProps = {
  items: Filter[];
  value?: Filter | null;
  className?: string;
  onChange: (v: Filter) => void;
};

const ActivityFilter = ({
  items = [],
  value,
  className,
  onChange,
}: ActivityFilterProps) => {
  return (
    <div
      className={cn(
        'w-full overflow-x-auto pb-1 md:w-auto md:overflow-x-hidden',
        className
      )}
    >
      <ul className="flex w-max flex-row items-center space-x-0.5 rounded-md border border-gray-300 bg-gray-100 p-1 shadow-xs">
        {items.map((item: Filter) => (
          <li key={item.key} className="shrink-0 md:shrink">
            <button
              type="button"
              className={cn(
                'flex cursor-pointer items-center justify-center space-x-1 border px-3 py-1 text-sm font-medium transition-colors focus-within:border-transparent focus-within:ring-2 focus-within:ring-blue-500 focus-visible:outline-none',
                value && value.key === item.key
                  ? 'rounded-md border-slate-200 bg-white text-slate-900 shadow-md'
                  : 'border-transparent text-slate-600'
              )}
              onClick={() => onChange(item)}
            >
              <p>{item.label}</p>
              {item.totalData !== null && (
                <span className="inline-block rounded-full border border-transparent bg-slate-300 px-1.5 py-0.5 text-xs text-slate-900">
                  {item.totalData}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityFilter;
