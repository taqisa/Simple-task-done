import { FilterType } from '@/types/todo';
import { Button } from '@/components/ui/button';

interface TodoFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  stats: {
    total: number;
    done: number;
    active: number;
  };
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'done', label: 'Done' },
  { value: 'todo', label: 'Todo' },
];

export const TodoFilters = ({ currentFilter, onFilterChange, stats }: TodoFiltersProps) => {
  const getCount = (filter: FilterType): number => {
    switch (filter) {
      case 'all': return stats.total;
      case 'done': return stats.done;
      case 'todo': return stats.active;
    }
  };

  return (
    <div className="flex gap-2 mb-4">
      {filters.map(({ value, label }) => (
        <Button
          key={value}
          variant={currentFilter === value ? 'default' : 'outline'}
          onClick={() => onFilterChange(value)}
          className="flex-1 h-10 font-medium transition-all"
        >
          {label}
          <span className="ml-2 text-xs opacity-75">
            ({getCount(value)})
          </span>
        </Button>
      ))}
    </div>
  );
};
