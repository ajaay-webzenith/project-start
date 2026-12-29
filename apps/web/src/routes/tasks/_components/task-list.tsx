import type {
  TaskRecord,
  TaskStatus,
} from "@repo/shared/services/task/task.model";
import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { Card, CardContent } from "@repo/ui/card";

interface TaskListProps {
  isMutating: boolean;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, nextStatus: TaskStatus) => void;
  tasks: TaskRecord[];
}

const NEXT_STATUS: Record<TaskStatus, TaskStatus> = {
  todo: "progressing",
  progressing: "done",
  done: "todo",
};

const STATUS_LABEL: Record<TaskStatus, string> = {
  todo: "To Do",
  progressing: "Progressing",
  done: "Done",
};

function getBadgeVariant(
  status: TaskStatus
): "outline" | "secondary" | "default" {
  if (status === "done") {
    return "default";
  }
  if (status === "progressing") {
    return "secondary";
  }
  return "outline";
}

export function TaskList({
  tasks,
  isMutating,
  onStatusChange,
  onDelete,
}: TaskListProps) {
  return (
    <div className="space-y-3" data-testid="task-list">
      {tasks.map((task) => (
        <Card key={task.id}>
          <CardContent className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-medium">{task.title}</h3>
                <Badge variant={getBadgeVariant(task.status)}>
                  {STATUS_LABEL[task.status]}
                </Badge>
              </div>
              {task.description ? (
                <p className="text-muted-foreground text-sm">
                  {task.description}
                </p>
              ) : null}
            </div>
            <div className="flex items-center gap-2">
              <Button
                disabled={isMutating}
                onClick={() =>
                  onStatusChange(task.id, NEXT_STATUS[task.status])
                }
                size="sm"
                variant="outline"
              >
                Move to {STATUS_LABEL[NEXT_STATUS[task.status]]}
              </Button>
              <Button
                disabled={isMutating}
                onClick={() => onDelete(task.id)}
                size="sm"
                variant="destructive"
              >
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
