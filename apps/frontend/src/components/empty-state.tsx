import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12">
      <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-border py-12 text-center">
        <ShoppingBag className="size-12 text-muted-foreground" />
        <div className="space-y-1">
          <p className="text-lg font-medium">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {actionLabel && actionHref && (
          <Link
            href={actionHref}
            className={cn(buttonVariants({ variant: "default" }))}
          >
            {actionLabel}
          </Link>
        )}
      </div>
    </div>
  );
}