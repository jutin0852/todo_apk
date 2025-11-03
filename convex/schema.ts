// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  tasks: defineTable({
    text: v.string(),
    completed: v.boolean(),
    createdAt: v.number(),
    order: v.optional(v.number()), 
  }).index("by_createdAt", ["createdAt"]),
});
