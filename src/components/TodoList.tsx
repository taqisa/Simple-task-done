import { useState } from 'react';
import { Trash2, CheckCircle } from 'lucide-react';
import { Todo, FilterType } from '@/types/todo';
import { TodoFilters } from './TodoFilters';
import { TodoItem } from './TodoItem';
import { EditTaskModal } from './EditTaskModal';
import { ConfirmModal } from './ConfirmModal';
import { Button } from '@/components/ui/button';

interface TodoListProps {
  todos: Todo[];
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onToggle: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  onDeleteDone: () => void;
  onDeleteAll: () => void;
  stats: {
    total: number;
    done: number;
    active: number;
  };
}

export const TodoList = ({
  todos,
  filter,
  onFilterChange,
  onToggle,
  onUpdate,
  onDelete,
  onDeleteDone,
  onDeleteAll,
  stats,
}: TodoListProps) => {
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [deletingTodo, setDeletingTodo] = useState<Todo | null>(null);
  const [showDeleteDoneModal, setShowDeleteDoneModal] = useState(false);
  const [showDeleteAllModal, setShowDeleteAllModal] = useState(false);

  const handleEditSave = (newText: string) => {
    if (editingTodo) {
      onUpdate(editingTodo.id, newText);
      setEditingTodo(null);
    }
  };

  const handleDeleteConfirm = () => {
    if (deletingTodo) {
      onDelete(deletingTodo.id);
      setDeletingTodo(null);
    }
  };

  const handleDeleteDoneConfirm = () => {
    onDeleteDone();
    setShowDeleteDoneModal(false);
  };

  const handleDeleteAllConfirm = () => {
    onDeleteAll();
    setShowDeleteAllModal(false);
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-foreground mb-4">Todo List</h2>

      <TodoFilters
        currentFilter={filter}
        onFilterChange={onFilterChange}
        stats={stats}
      />

      <div className="space-y-2 mb-6 min-h-[120px]">
        {todos.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-muted-foreground">
            <p>No tasks.</p>
          </div>
        ) : (
          todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onEdit={setEditingTodo}
              onDelete={setDeletingTodo}
            />
          ))
        )}
      </div>

      {stats.total > 0 && (
        <div className="flex gap-3">
          <Button
            variant="destructive"
            className="flex-1 h-12 font-semibold shadow-md hover:shadow-lg transition-all duration-200"
            onClick={() => setShowDeleteDoneModal(true)}
            disabled={stats.done === 0}
          >
            <CheckCircle className="h-5 w-5 mr-2" />
            Delete Done Tasks
          </Button>

          <Button
            variant="destructive"
            className="flex-1 h-12 font-semibold shadow-md hover:shadow-lg transition-all duration-200"
            onClick={() => setShowDeleteAllModal(true)}
          >
            <Trash2 className="h-5 w-5 mr-2" />
            Delete All Tasks
          </Button>
        </div>
      )}

      {/* Edit Modal */}
      <EditTaskModal
        isOpen={!!editingTodo}
        onClose={() => setEditingTodo(null)}
        onSave={handleEditSave}
        initialText={editingTodo?.text || ''}
      />

      {/* Delete Single Task Modal */}
      <ConfirmModal
        isOpen={!!deletingTodo}
        onClose={() => setDeletingTodo(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Task"
        message="Are you sure you want to delete this task?"
      />

      {/* Delete Done Tasks Modal */}
      <ConfirmModal
        isOpen={showDeleteDoneModal}
        onClose={() => setShowDeleteDoneModal(false)}
        onConfirm={handleDeleteDoneConfirm}
        title="Delete Done Tasks"
        message="Are you sure you want to delete all completed tasks?"
      />

      {/* Delete All Tasks Modal */}
      <ConfirmModal
        isOpen={showDeleteAllModal}
        onClose={() => setShowDeleteAllModal(false)}
        onConfirm={handleDeleteAllConfirm}
        title="Delete All Tasks"
        message="Are you sure you want to delete all tasks?"
      />
    </div>
  );
};
