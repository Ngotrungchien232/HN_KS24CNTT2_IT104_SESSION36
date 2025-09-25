import axios from "axios";

export interface ApiTask {
  id: number | string;
  taskName: string;
  completed: boolean;
  priority: "LOW" | "MEDIUM" | "HIGH";
}

const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: { "Content-Type": "application/json" },
});

export async function fetchTasksApi(): Promise<ApiTask[]> {
  const { data } = await api.get<ApiTask[]>("/tasks");
  return data;
}

export async function addTaskApi(
  payload: Omit<ApiTask, "id">
): Promise<ApiTask> {
  const { data } = await api.post<ApiTask>("/tasks", payload);
  return data;
}

export async function toggleTaskApi(
  id: ApiTask["id"],
  completed: boolean
): Promise<ApiTask> {
  const { data } = await api.patch<ApiTask>(`/tasks/${id}`, { completed });
  return data;
}

export async function deleteTaskApi(id: ApiTask["id"]): Promise<void> {
  await api.delete(`/tasks/${id}`);
}

export async function updateTaskApi(
  id: ApiTask["id"],
  payload: Partial<Omit<ApiTask, "id">>
): Promise<ApiTask> {
  const { data } = await api.patch<ApiTask>(`/tasks/${id}`, payload);
  return data;
}
