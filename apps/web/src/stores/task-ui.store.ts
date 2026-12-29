import type { TaskStatus } from "@repo/shared/services/task/task.model";
import { create } from "zustand";

export type TaskStatusFilter = "all" | TaskStatus;

interface TaskUiState {
  resetFilters: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: TaskStatusFilter) => void;
  statusFilter: TaskStatusFilter;
}

export const useTaskUiStore = create<TaskUiState>((set) => ({
  statusFilter: "all",
  searchQuery: "",
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  resetFilters: () => set({ statusFilter: "all", searchQuery: "" }),
}));
