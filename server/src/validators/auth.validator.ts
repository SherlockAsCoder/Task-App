import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(["user", "admin"]).default("user"),
});

export const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
});

export const taskSchema = z.object({
    title: z.string().min(1, "Title is required").max(200, "Title too long"),
});

export const taskUpdateSchema = z.object({
    title: z.string().min(1).max(200).optional(),
    completed: z.boolean().optional(),
}).refine((data) => data.title !== undefined || data.completed !== undefined, {
    message: "At least one field (title or completed) must be provided",
});