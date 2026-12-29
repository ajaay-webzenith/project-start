import type { CreateTaskInput } from "@repo/shared/services/task/task.model";
import { Button } from "@repo/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { Input } from "@repo/ui/input";
import type { FormEvent } from "react";
import { useState } from "react";

interface TaskFormProps {
  isSubmitting: boolean;
  onSubmit: (input: CreateTaskInput) => void;
}

export function TaskForm({ isSubmitting, onSubmit }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }

    onSubmit({
      title: trimmedTitle,
      description: description.trim() || null,
      status: "todo",
    });

    setTitle("");
    setDescription("");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Task</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={handleSubmit}
        >
          <div className="flex-1">
            <label className="sr-only" htmlFor="task-title">
              Task title
            </label>
            <Input
              id="task-title"
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Task title"
              required
              value={title}
            />
          </div>
          <div className="flex-1">
            <label className="sr-only" htmlFor="task-description">
              Description
            </label>
            <Input
              id="task-description"
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Optional description"
              value={description}
            />
          </div>
          <Button disabled={isSubmitting || !title.trim()} type="submit">
            {isSubmitting ? "Creating..." : "Add Task"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
