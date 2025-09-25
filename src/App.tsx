import FilterControls from "./components/FilterControls";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTask,
  deleteTask,
  fetchTasks,
  toggleTask,
} from "./slices/tasksSlice";
import type { RootState } from "./slices";
import { CircularProgress } from "@mui/material";

interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}

const App = () => {
  const dispatch = useDispatch();
  const tasks = useSelector((state: RootState) => state.tasks.items);
  const loading = useSelector((state: RootState) => state.tasks.loading);
  const error = useSelector((state: RootState) => state.tasks.error);

  useEffect(() => {
    dispatch(fetchTasks() as any);
  }, [dispatch]);

  const [filters, setFilters] = useState({
    status: "all",
    search: "",
  });

  const [editing, setEditing] = useState<{
    id: string | number;
    title: string;
    priority: "low" | "medium" | "high";
  } | null>(null);

  const startEdit = (task: {
    id: string | number;
    title: string;
    priority: "low" | "medium" | "high";
  }) => {
    setEditing({ id: task.id, title: task.title, priority: task.priority });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdate = () => {
    if (!editing) return;
    const trimmed = editing.title.trim();
    if (!trimmed) return alert("Tên công việc không được để trống");
    const duplicated = tasks.some(
      (t) =>
        t.title.toLowerCase() === trimmed.toLowerCase() && t.id !== editing.id
    );
    if (duplicated) return alert("Tên công việc không được trùng");
    if (!editing.priority) return alert("Phải chọn độ ưu tiên");
    dispatch(
      updateTask({
        id: editing.id,
        title: trimmed,
        priority: editing.priority,
      }) as any
    );
    setEditing(null);
  };

  const handleAdd = (title: string, priority: "low" | "medium" | "high") => {
    dispatch(addTask({ title, priority }) as any);
  };

  const handleToggle = (id: string | number) => {
    const target = tasks.find((t) => t.id === id);
    if (!target) return;
    dispatch(toggleTask({ id, completed: !target.completed }) as any);
  };

  const handleDelete = (id: string | number) => {
    dispatch(deleteTask(id) as any);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchStatus =
        filters.status === "all" ||
        (filters.status === "completed" && t.completed) ||
        (filters.status === "active" && !t.completed);

      const matchSearch = t.title
        .toLowerCase()
        .includes(filters.search.toLowerCase());

      return matchStatus && matchSearch;
    });
  }, [tasks, filters.status, filters.search]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto p-8 relative">
        <h1 className="text-3xl font-extrabold mb-8 text-center flex items-center justify-center gap-3">
          <span>📝</span>
          <span>Task Manager</span>
        </h1>
        {editing ? (
          <div className="flex gap-4 items-center bg-white p-5 rounded-2xl shadow-md mb-6">
            <TextField
              label="Công việc mới"
              variant="outlined"
              size="small"
              value={editing.title}
              onChange={(e) =>
                setEditing({ ...editing, title: e.target.value })
              }
              className="flex-1"
            />
            <FormControl size="small" className="w-44">
              <InputLabel>Ưu tiên</InputLabel>
              <Select
                value={editing.priority}
                onChange={(e) =>
                  setEditing({ ...editing, priority: e.target.value as any })
                }
                label="Ưu tiên"
              >
                <MenuItem value="low">Thấp</MenuItem>
                <MenuItem value="medium">Trung bình</MenuItem>
                <MenuItem value="high">Cao</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              color="primary"
              onClick={handleUpdate}
              sx={{ px: 3.5, height: 40, fontWeight: 700 }}
            >
              CẬP NHẬT
            </Button>
          </div>
        ) : (
          <TaskForm onAdd={handleAdd} />
        )}
        <FilterControls
          status={filters.status}
          search={filters.search}
          onStatusChange={(status) => setFilters({ ...filters, status })}
          onSearchChange={(search) => setFilters({ ...filters, search })}
        />
        {/* Error message */}
        {error && (
          <div className="mb-4 text-red-600 text-sm text-center">{error}</div>
        )}
        <div className={loading ? "opacity-50 pointer-events-none" : ""}>
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              {...task}
              onToggle={handleToggle}
              onDelete={handleDelete}
              // @ts-ignore
              onEdit={() => startEdit(task)}
            />
          ))}
        </div>
        {/* TODO: Inline edit form could be inserted above list when clicking edit */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/70 rounded-full p-6 shadow">
              <CircularProgress size={36} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
