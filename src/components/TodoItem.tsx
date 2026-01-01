import { CheckSquare, Square, Pencil, Trash2 } from 'lucide-react';
import { Todo } from '@/types/todo';
import { Button } from '@/components/ui/button';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (todo: Todo) => void;
}

export const TodoItem = ({ todo, onToggle, onEdit, onDelete }: TodoItemProps) => {
  return (
    <div className="group flex items-center gap-3 p-4 bg-card rounded-lg border border-border hover:border-primary/50 hover:shadow-md transition-all duration-200 animate-slide-in">
      <button
        onClick={() => onToggle(todo.id)}
        className="flex-shrink-0 text-muted-foreground hover:text-primary transition-colors"
        aria-label={todo.isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.isCompleted ? (
          <CheckSquare className="h-6 w-6 text-success" />
        ) : (
          <Square className="h-6 w-6" />
        )}
      </button>

      <span
        className={`flex-1 text-base transition-all ${todo.isCompleted
            ? 'task-completed'
            : 'text-foreground'
          }`}
      >
        {todo.text}
      </span>

      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-warning hover:text-warning hover:bg-warning/10 transition-all duration-200"
          onClick={() => onEdit(todo)}
          aria-label="Edit task"
        >
          <Pencil className="h-5 w-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
          onClick={() => onDelete(todo)}
          aria-label="Delete task"
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};
