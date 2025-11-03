import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { useState } from "react";
import { FilterType, Task } from "../types/task";
import { Id } from "../convex/_generated/dataModel";

export const useTask = () => {
  const tasks = useQuery(api.task.get);
  const createTask = useMutation(api.task.create);
  const toggleTask = useMutation(api.task.toggle);
  const removeTask = useMutation(api.task.remove);
  const clearCompletedTasks = useMutation(api.task.clearCompleted);
  const [filter, setFilter] = useState<FilterType>("all");

  const handleDelete = async (id: Id<"tasks">) => {
    await removeTask({ id });
  };
  const handleToggle = async (id: Id<"tasks">) => {
    await toggleTask({ id });
  };
  const handleSubmit = async (text: string, completed: boolean) => {
    if (text.trim() == "") return;
    await createTask({ text, completed });
  };

  const handleClear = async () => {
    await clearCompletedTasks();
  };

  const getFilteredTasks = (): Task[] => {
    if (!tasks) return [];

    switch (filter) {
      case "active":
        return tasks.filter((task) => !task.completed);
      case "completed":
        return tasks.filter((task) => task.completed);
      default:
        return tasks;
    }
  };
  return {
    tasks,
    handleClear,
    handleDelete,
    handleSubmit,
    handleToggle,
    getFilteredTasks,
    filter,
    setFilter,
  };
};
