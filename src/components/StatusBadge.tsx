import { cn } from "@/lib/utils";

type Status = "healthy" | "degraded" | "down" | "maintenance";

interface StatusBadgeProps {
  status: Status;
  label?: string;
}

const statusConfig: Record<Status, { color: string; dot: string; text: string }> = {
  healthy: { color: "bg-green-50 text-green-700 border-green-200", dot: "bg-green-500", text: "Healthy" },
  degraded: { color: "bg-yellow-50 text-yellow-700 border-yellow-200", dot: "bg-yellow-500", text: "Degraded" },
  down: { color: "bg-red-50 text-red-700 border-red-200", dot: "bg-red-500", text: "Down" },
  maintenance: { color: "bg-blue-50 text-blue-700 border-blue-200", dot: "bg-blue-500", text: "Maintenance" },
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", config.color)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
      {label || config.text}
    </span>
  );
}
