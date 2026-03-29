import { cn, formatDate } from "@/lib/utils";
import type { Deployment } from "@/lib/api-client";

interface DeploymentListProps {
  deployments: Deployment[];
}

const statusIndicator = {
  pending: "bg-yellow-400",
  building: "bg-blue-400 animate-pulse",
  deployed: "bg-green-400",
  failed: "bg-red-400",
};

const envBadge = {
  production: "bg-red-50 text-red-700 border-red-200",
  staging: "bg-blue-50 text-blue-700 border-blue-200",
  preview: "bg-gray-50 text-gray-700 border-gray-200",
};

export function DeploymentList({ deployments }: DeploymentListProps) {
  if (deployments.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-gray-500">
        No deployments yet
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-100">
      {deployments.map((deploy) => (
        <div key={deploy.id} className="flex items-center gap-3 py-3 px-1">
          <span className={cn("h-2 w-2 rounded-full", statusIndicator[deploy.status])} />
          <span className={cn("rounded border px-2 py-0.5 text-xs font-medium", envBadge[deploy.environment])}>
            {deploy.environment}
          </span>
          <code className="text-xs text-gray-500 font-mono">{deploy.commitSha.slice(0, 7)}</code>
          <span className="ml-auto text-xs text-gray-400">{formatDate(deploy.createdAt)}</span>
        </div>
      ))}
    </div>
  );
}
