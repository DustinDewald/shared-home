import { Card } from "../../components/ui/card/card";
import type { Task } from "../../types/tasks.types"
import './styles/tasksSummary.scss';

interface TasksSummaryProps  {
  isLoading: boolean,
  tasks: Task[],
}

export function TasksSummary({isLoading, tasks}: TasksSummaryProps) {
  return (
    <section>
      {isLoading
        ? <p>Aufgaben werden geladen...</p>
        : <Card type="tall" innerLayout="columnStart" width={400}>
            <h1>Deine Aufgaben</h1>
            {tasks.map((task) => (
              <p>{task.title}</p>
            ))}
          </Card>
      }
    </section>
  )
}