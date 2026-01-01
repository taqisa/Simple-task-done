import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface EditTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (text: string) => void;
  initialText: string;
}

export const EditTaskModal = ({
  isOpen,
  onClose,
  onSave,
  initialText,
}: EditTaskModalProps) => {
  const [text, setText] = useState(initialText);
  const [error, setError] = useState('');

  useEffect(() => {
    setText(initialText);
    setError('');
  }, [initialText, isOpen]);

  const handleSave = () => {
    const trimmed = text.trim();

    if (!trimmed) {
      setError('Task cannot be empty');
      return;
    }

    if (trimmed.length < 5) {
      setError('Task must be at least 5 characters long');
      return;
    }

    onSave(trimmed);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Rename Task</DialogTitle>
        </DialogHeader>

        <div className="space-y-2 py-4">
          <Input
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError('');
            }}
            placeholder="Task name"
            className={`h-12 text-base ${error ? 'border-destructive' : ''}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSave();
              }
            }}
          />
          {error && (
            <p className="text-sm text-destructive animate-fade-in">{error}</p>
          )}
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={onClose} className="h-11 font-semibold">
            Cancel
          </Button>
          <Button onClick={handleSave} className="h-11 font-semibold">
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
