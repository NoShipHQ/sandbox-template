import { z } from "zod";

export const createProjectSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().max(500).optional(),
  repoUrl: z.string().url("Must be a valid URL").startsWith("https://github.com/"),
});

export const deploySchema = z.object({
  environment: z.enum(["production", "staging", "preview"]),
  commitSha: z.string().length(40).optional(),
  force: z.boolean().default(false),
});

export const updateUserSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().email().optional(),
  role: z.enum(["admin", "developer", "viewer"]).optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type DeployInput = z.infer<typeof deploySchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
