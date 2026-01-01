import { TodoInput } from '@/components/TodoInput';
import { TodoList } from '@/components/TodoList';
import { useTodos } from '@/hooks/useTodos';
import { ClipboardList } from 'lucide-react';

const Index = () => {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    deleteDoneTasks,
    deleteAllTasks,
    stats,
  } = useTodos();

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      {/* Header */}
      <header className="max-w-lg mx-auto mb-10">
        <div className="flex items-center justify-center gap-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-purple-500/20 shadow-lg">
            <ClipboardList className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Todo Manager
          </h1>
        </div>
        <p className="text-center text-muted-foreground mt-3 text-base">
          Organize your tasks efficiently and stay productive
        </p>
      </header>

      {/* Main Card */}
      <main className="max-w-lg mx-auto">
        <div className="bg-card rounded-2xl shadow-xl border border-border p-8 animate-scale-in hover:shadow-2xl transition-shadow duration-300">
          <TodoInput onAdd={addTodo} />

          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent my-8" />

          <TodoList
            todos={todos}
            filter={filter}
            onFilterChange={setFilter}
            onToggle={toggleTodo}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
            onDeleteDone={deleteDoneTasks}
            onDeleteAll={deleteAllTasks}
            stats={stats}
          />
        </div>

        <footer className="mt-8 text-center space-y-3">
          <p className="text-sm text-muted-foreground">
            Tasks are saved automatically to your browser
          </p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground">Made with love by</span>
            <span className="text-lg font-bold bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
              TAQI
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Index;
