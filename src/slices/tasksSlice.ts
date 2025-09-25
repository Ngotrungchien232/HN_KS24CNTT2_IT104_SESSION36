import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ApiTask } from "../apis/tasks";
import {
  addTaskApi,
  deleteTaskApi,
  fetchTasksApi,
  toggleTaskApi,
  updateTaskApi,
} from "../apis/tasks";

export type Priority = "low" | "medium" | "high";

export interface TaskItem {
  id: string | number;
  title: string;
  completed: boolean;
  priority: Priority;
}

function mapFromApi(api: ApiTask): TaskItem {
  return {
    id: api.id,
    title: api.taskName,
    completed: api.completed,
    priority: api.priority.toLowerCase() as Priority,
  };
}

function mapToApi(task: Omit<TaskItem, "id">): Omit<ApiTask, "id"> {
  return {
    taskName: task.title,
    completed: task.completed,
    priority: task.priority.toUpperCase() as ApiTask["priority"],
  };
}

export const fetchTasks = createAsyncThunk("tasks/fetch", async () => {
  const data = await fetchTasksApi();
  await new Promise((r) => setTimeout(r, 500));
  return data.map(mapFromApi);
});

export const addTask = createAsyncThunk(
  "tasks/add",
  async (payload: { title: string; priority: Priority }) => {
    const created = await addTaskApi(
      mapToApi({
        title: payload.title,
        priority: payload.priority,
        completed: false,
      })
    );
    return mapFromApi(created);
  }
);

export const toggleTask = createAsyncThunk(
  "tasks/toggle",
  async (payload: { id: string | number; completed: boolean }) => {
    const updated = await toggleTaskApi(payload.id, payload.completed);
    return mapFromApi(updated);
  }
);

export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (id: string | number) => {
    await deleteTaskApi(id);
    return id;
  }
);

export const updateTask = createAsyncThunk(
  "tasks/update",
  async (payload: {
    id: string | number;
    title: string;
    priority: Priority;
  }) => {
    const updated = await updateTaskApi(payload.id, {
      taskName: payload.title,
      priority: payload.priority.toUpperCase() as ApiTask["priority"],
    });
    return mapFromApi(updated);
  }
);

interface TasksState {
  items: TaskItem[];
  loading: boolean;
  error?: string;
}

const initialState: TasksState = {
  items: [],
  loading: false,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(
        fetchTasks.fulfilled,
        (state, action: PayloadAction<TaskItem[]>) => {
          state.loading = false;
          state.items = action.payload;
        }
      )
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(addTask.fulfilled, (state, action: PayloadAction<TaskItem>) => {
        state.items.push(action.payload);
        state.loading = false;
      })
      .addCase(addTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(toggleTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        toggleTask.fulfilled,
        (state, action: PayloadAction<TaskItem>) => {
          state.items = state.items.map((t) =>
            t.id === action.payload.id ? action.payload : t
          );
          state.loading = false;
        }
      )
      .addCase(toggleTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        deleteTask.fulfilled,
        (state, action: PayloadAction<string | number>) => {
          state.items = state.items.filter((t) => t.id !== action.payload);
          state.loading = false;
        }
      )
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        updateTask.fulfilled,
        (state, action: PayloadAction<TaskItem>) => {
          state.items = state.items.map((t) =>
            t.id === action.payload.id ? action.payload : t
          );
          state.loading = false;
        }
      )
      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default tasksSlice.reducer;
