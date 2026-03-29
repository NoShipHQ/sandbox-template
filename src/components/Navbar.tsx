import { cn } from "@/lib/utils";
import { config } from "@/lib/config";

interface NavbarProps {
  currentPath: string;
}

const navItems = [
  { label: "Dashboard", path: "/" },
  { label: "Projects", path: "/projects" },
  { label: "Deployments", path: "/deployments" },
  { label: "Settings", path: "/settings" },
];

export function Navbar({ currentPath }: NavbarProps) {
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="text-lg font-bold text-gray-900">{config.appName}</span>
            <div className="flex gap-1">
              {navItems.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    currentPath === item.path
                      ? "bg-gray-100 text-gray-900"
                      : "text-gray-500 hover:text-gray-700",
                  )}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <span className="text-xs text-gray-400">v{config.version}</span>
        </div>
      </div>
    </nav>
  );
}
