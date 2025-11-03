import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { Doc, Id } from "./_generated/dataModel";

export const get = query({
  handler: async (ctx) => {
    const tasks = await ctx.db.query("tasks").order("desc").collect();
    return tasks;
  },
});

export const create = mutation({
  args: {
    text: v.string(),
    completed: v.boolean(),
  },
  handler: async (ctx, args) => {
    const taskId = await ctx.db.insert("tasks", {
      text: args.text,
      completed: args.completed,
      createdAt: Date.now(),
      order: Date.now(),
    });
    return taskId;
  },
});

export const toggle = mutation({
  args: {
    id: v.id("tasks"),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.id);
    if (!task) throw new Error("Task not found");

    await ctx.db.patch(args.id, {
      completed: !task.completed,
    });
  },
});

// Delete a task
export const remove = mutation({
  args: {
    id: v.id("tasks"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// Clear all completed tasks
export const clearCompleted = mutation({
  handler: async (ctx) => {
    const completedTasks = await ctx.db
      .query("tasks")
      .filter((q) => q.eq(q.field("completed"), true))
      .collect();

    await Promise.all(completedTasks.map((task) => ctx.db.delete(task._id)));
  },
});

export const updateOrder = mutation({
  args: { tasks: v.array(v.object({ id: v.id("tasks"), order: v.number() })) },
  handler: async ({ db }, { tasks }) => {
    for (const { id, order } of tasks) {
      await db.patch(id, { order });
    }
  },
});
