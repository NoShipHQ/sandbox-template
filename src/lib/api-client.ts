import { config } from "./config";

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
};

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, headers = {} } = options;

  const res = await fetch(`${config.apiUrl}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    throw new ApiError(res.status, `API error: ${res.statusText}`);
  }

  return res.json();
}

export const api = {
  users: {
    list: () => request<User[]>("/users"),
    get: (id: string) => request<User>(`/users/${id}`),
    update: (id: string, data: Partial<User>) =>
      request<User>(`/users/${id}`, { method: "PUT", body: data }),
  },
  projects: {
    list: () => request<Project[]>("/projects"),
    get: (id: string) => request<Project>(`/projects/${id}`),
    create: (data: CreateProjectInput) =>
      request<Project>("/projects", { method: "POST", body: data }),
  },
  deployments: {
    list: (projectId: string) => request<Deployment[]>(`/projects/${projectId}/deployments`),
    trigger: (projectId: string, env: string) =>
      request<Deployment>(`/projects/${projectId}/deploy`, {
        method: "POST",
        body: { environment: env },
      }),
  },
};

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "developer" | "viewer";
  avatarUrl: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  repoUrl: string;
  lastDeployedAt: string;
  status: "active" | "paused" | "archived";
}

export interface CreateProjectInput {
  name: string;
  description: string;
  repoUrl: string;
}

export interface Deployment {
  id: string;
  projectId: string;
  environment: "production" | "staging" | "preview";
  status: "pending" | "building" | "deployed" | "failed";
  commitSha: string;
  createdAt: string;
}
