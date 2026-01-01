export interface Todo {
  id: string;
  text: string;
  isCompleted: boolean;
  createdAt: number;
}

export type FilterType = 'all' | 'done' | 'todo';
