import { useEffect, useState } from "react";
import { tasksService } from "../../services/tasksService";
import type { Task } from "../../types/tasks.types";
import { TasksForm } from "./tasksForm";
import { TasksSummary } from "./tasksSummary";
import './styles/tasksPage.scss';

export function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  
  const createTaskSuccess = (newTask: Task) => {
    setTasks((prev) => [...prev, newTask]);
  }

  useEffect(() => {
    const initUserTasks = async () => {
      try {
        setError('');
        const userTasks = await tasksService.findAll();
        setTasks(userTasks);
      } catch(err) {
        setError(err instanceof Error ? err.message : 'Aufgaben konnten nicht geladen werden.')
      } finally {
        setIsLoading(false);
      }
    };

    initUserTasks();
  }, []);

  return (
    <section style={{display: 'flex', flexDirection:'row', justifyContent:'center', gap: 50, width:'100%'}}>
      {error && <p style={{ color: 'red', marginBottom: 16 }}>{error}</p>}
      <TasksSummary isLoading={isLoading} tasks={tasks}/>
      <TasksForm onSuccess={createTaskSuccess} />
    </section>
  )
}