import Link from "next/link";
import { ChevronRight } from "lucide-react";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[var(--color-text-muted)]">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
            {index > 0 ? <ChevronRight className="h-4 w-4" /> : null}
            {item.href && !isLast ? (
              <Link className="transition hover:text-[var(--color-primary)]" href={item.href}>
                {item.label}
              </Link>
            ) : (
              <span
                className={isLast ? "font-medium text-[var(--color-primary)]" : ""}
                title={isLast && item.label.length > 48 ? item.label : undefined}
              >
                {isLast && item.label.length > 48
                  ? `${item.label.slice(0, 48).trimEnd()}…`
                  : item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
