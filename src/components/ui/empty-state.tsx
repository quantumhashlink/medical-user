import { PackageOpen } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  message: string;
  icon?: React.ReactNode;
}

export function EmptyState({ title, message, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 text-gray-300">
        {icon || <PackageOpen className="h-16 w-16" />}
      </div>
      {title && <h3 className="text-lg font-semibold text-gray-700 mb-1">{title}</h3>}
      <p className="text-sm text-gray-500 max-w-sm">{message}</p>
    </div>
  );
}
