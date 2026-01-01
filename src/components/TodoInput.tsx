import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

interface ValidationError {
  message: string;
}

const validateTask = (text: string): ValidationError | null => {
  const trimmed = text.trim();

  if (!trimmed) {
    return { message: 'Task cannot be empty' };
  }

  if (trimmed.length < 5) {
    return { message: 'Task must be at least 5 characters long' };
  }

  // Check if task starts with a number
  if (/^\d/.test(trimmed)) {
    return { message: 'Task cannot start with a number' };
  }

  return null;
};

export const TodoInput = ({ onAdd }: TodoInputProps) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<ValidationError | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateTask(inputValue);

    if (validationError) {
      setError(validationError);
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 300);
      return;
    }

    onAdd(inputValue);
    setInputValue('');
    setError(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) {
      setError(null);
    }
  };

  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">TodoInput</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <Input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="New Todo"
            className={`h-12 text-base transition-all ${error
              ? 'border-destructive focus-visible:ring-destructive'
              : ''
              } ${isShaking ? 'animate-shake' : ''}`}
          />
        </div>

        {error && (
          <p className="text-sm text-destructive animate-fade-in">
            {error.message}
          </p>
        )}

        <Button
          type="submit"
          className="w-full h-13 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
        >
          Add new task
        </Button>
      </form>
    </div>
  );
};
