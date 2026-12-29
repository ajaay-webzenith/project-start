import { $api } from "@repo/shared/api";
import { useQueryClient } from "@tanstack/react-query";

const TASKS_QUERY_KEY = ["get", "/tasks"] as const;

export const useTasks = () => $api.useQuery("get", "/tasks");

export const useTaskById = (id: string) =>
  $api.useQuery("get", "/tasks/{id}", {
    params: { path: { id } },
  });

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return $api.useMutation("post", "/tasks", {
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return $api.useMutation("patch", "/tasks/{id}", {
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return $api.useMutation("delete", "/tasks/{id}", {
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
    },
  });
};
