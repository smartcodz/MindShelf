import type { ReactNode } from "react";
import { BookOpen } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode; // for example a button that invites the next step
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50">
        <BookOpen className="h-7 w-7 text-brand-600" aria-hidden="true" />
      </div>
      <h2 className="mt-4 font-display text-xl font-semibold text-gray-900">
        {title}
      </h2>
      <p className="mt-1 text-gray-600">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
