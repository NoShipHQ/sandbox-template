import { formatRelativeTime } from "@/lib/utils";
import type { Project } from "@/lib/api-client";

interface ProjectCardProps {
  project: Project;
  onDeploy?: (projectId: string) => void;
}

const statusColors = {
  active: "bg-green-100 text-green-800",
  paused: "bg-yellow-100 text-yellow-800",
  archived: "bg-gray-100 text-gray-600",
};

export function ProjectCard({ project, onDeploy }: ProjectCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
          <p className="mt-1 text-sm text-gray-500">{project.description}</p>
        </div>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[project.status]}`}>
          {project.status}
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
        <span>Last deployed {formatRelativeTime(project.lastDeployedAt)}</span>
        {onDeploy && project.status === "active" && (
          <button
            onClick={() => onDeploy(project.id)}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Deploy →
          </button>
        )}
      </div>
    </div>
  );
}
