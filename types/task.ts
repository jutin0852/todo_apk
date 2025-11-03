// types/task.ts
import { Doc } from "../convex/_generated/dataModel";

export type Task = Doc<"tasks">;

export type FilterType = "all" | "active" | "completed";
