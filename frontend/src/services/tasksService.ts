import type { Task } from "../types/tasks.types";
import { apiFetch } from "./apiClient";

export const tasksService = {
  create : (title: string) => apiFetch<Task>('/tasks', {
    method: 'POST',
    body: JSON.stringify({ title }),
  }),

  findAll: () => apiFetch<Task[]>('/tasks', {
    method: 'GET',
  }),
}