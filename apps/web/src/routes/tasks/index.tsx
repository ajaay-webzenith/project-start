import type {
  CreateTaskInput,
  TaskStatus,
} from "@repo/shared/services/task/task.model";
import { Button } from "@repo/ui/button";
import { Card, CardContent } from "@repo/ui/card";
import { Input } from "@repo/ui/input";
import { createFileRoute } from "@tanstack/react-router";
import type { TaskStatusFilter } from "../../stores/task-ui.store";
import { useTaskUiStore } from "../../stores/task-ui.store";
import { TaskForm } from "./_components/task-form";
import { TaskList } from "./_components/task-list";
import {
  useCreateTask,
  useDeleteTask,
  useTasks,
  useUpdateTask,
} from "./_query/task.query";

export const Route = createFileRoute("/tasks/")({
  component: TasksPage,
});

const FILTER_OPTIONS: ReadonlyArray<{
  value: TaskStatusFilter;
  label: string;
}> = [
  { value: "all", label: "All" },
  { value: "todo", label: "To Do" },
  { value: "in_progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

function TasksPage() {
  const { data, isLoading, isError, refetch } = useTasks();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const { statusFilter, searchQuery, setStatusFilter, setSearchQuery } =
    useTaskUiStore();

  const handleCreate = (input: CreateTaskInput) => {
    createTask.mutate({ body: input });
  };

  const handleStatusChange = (id: string, status: TaskStatus) => {
    updateTask.mutate({
      params: { path: { id } },
      body: { status },
    });
  };

  const handleDelete = (id: string) => {
    deleteTask.mutate({
      params: { path: { id } },
    });
  };

  const filteredTasks = (data ?? []).filter((task) => {
    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      task.title.toLowerCase().includes(query) ||
      (task.description?.toLowerCase().includes(query) ?? false);
    return matchesStatus && matchesQuery;
  });

  const isMutating =
    createTask.isPending || updateTask.isPending || deleteTask.isPending;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Tasks</h1>
        <p className="text-muted-foreground text-sm">
          End-to-end typed vertical slice powered by Drizzle, TaskService, Hono,
          OpenAPI, and TanStack Query.
        </p>
      </div>

      <TaskForm isSubmitting={createTask.isPending} onSubmit={handleCreate} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_OPTIONS.map((option) => (
            <Button
              key={option.value}
              onClick={() => setStatusFilter(option.value)}
              size="sm"
              variant={statusFilter === option.value ? "default" : "outline"}
            >
              {option.label}
            </Button>
          ))}
        </div>
        <div className="w-full sm:w-64">
          <label className="sr-only" htmlFor="task-search">
            Search tasks
          </label>
          <Input
            id="task-search"
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search tasks..."
            value={searchQuery}
          />
        </div>
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="text-muted-foreground py-10 text-center text-sm">
            Loading tasks...
          </CardContent>
        </Card>
      ) : null}

      {!isLoading && isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="text-destructive text-sm font-medium">
              Failed to load tasks. Ensure the Hono API and PostgreSQL are
              running.
            </p>
            <Button onClick={() => refetch()} size="sm" variant="outline">
              Retry
            </Button>
          </CardContent>
        </Card>
      ) : null}

      {!(isLoading || isError) && filteredTasks.length === 0 ? (
        <Card>
          <CardContent className="text-muted-foreground py-10 text-center text-sm">
            No tasks found. Create your first task above.
          </CardContent>
        </Card>
      ) : null}

      {!(isLoading || isError) && filteredTasks.length > 0 ? (
        <TaskList
          isMutating={isMutating}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
          tasks={filteredTasks}
        />
      ) : null}
    </div>
  );
}
