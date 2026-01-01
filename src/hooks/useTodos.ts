import { useState, useEffect, useCallback } from 'react';
import { Todo, FilterType } from '@/types/todo';

const STORAGE_KEY = 'todo-manager-tasks';

const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

const loadTodos = (): Todo[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveTodos = (todos: Todo[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  // Load todos from localStorage on mount
  useEffect(() => {
    setTodos(loadTodos());
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = useCallback((text: string): void => {
    const newTodo: Todo = {
      id: generateId(),
      text: text.trim(),
      isCompleted: false,
      createdAt: Date.now(),
    };
    setTodos(prev => [...prev, newTodo]);
  }, []);

  const updateTodo = useCallback((id: string, newText: string): void => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((id: string): void => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  const toggleTodo = useCallback((id: string): void => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  }, []);

  const deleteDoneTasks = useCallback((): void => {
    setTodos(prev => prev.filter(todo => !todo.isCompleted));
  }, []);

  const deleteAllTasks = useCallback((): void => {
    setTodos([]);
  }, []);

  const filteredTodos = todos.filter(todo => {
    if (filter === 'done') return todo.isCompleted;
    if (filter === 'todo') return !todo.isCompleted;
    return true;
  });

  const stats = {
    total: todos.length,
    done: todos.filter(t => t.isCompleted).length,
    active: todos.filter(t => !t.isCompleted).length,
  };

  return {
    todos: filteredTodos,
    filter,
    setFilter,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    deleteDoneTasks,
    deleteAllTasks,
    stats,
  };
};
