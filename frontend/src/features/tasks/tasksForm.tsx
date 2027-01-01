import { useState, type SubmitEvent } from 'react';
import { Card } from '../../components/ui/card/card';
import Textfield from '../../components/input/textfield/textfield';
import Button from '../../components/input/button/button';
import { tasksService } from '../../services/tasksService';
import type { Task } from '../../types/tasks.types';
import './styles/tasksForm.scss';

interface TasksFormProps {
  onSuccess: (newTask: Task) => void;
}

export function TasksForm({ onSuccess }: TasksFormProps) {
  const [taskTitle, setTaskTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const createdTask = await tasksService.create(taskTitle);
      setTaskTitle('');
      onSuccess(createdTask);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Aufgabe konnte nicht erstellt werden.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card type="square" width={'450px'} innerLayout="columnStart">
      <h1 style={{ marginTop: 20, marginBottom: 24 }}>Aufgabe Erstellen</h1>

      {error && <p style={{ color: 'red', marginBottom: 16 }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Textfield value={taskTitle} setValue={setTaskTitle} label="Titel" />
        <Button type="submit" text={isSubmitting ? 'Lädt...' : 'Neue Aufgabe erstellen'} handleClick={() => {}} />
      </form>
    </Card>
  );
}
