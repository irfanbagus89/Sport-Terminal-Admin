import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import BreadcrumbNav, {
  type BreadcrumbNavItem,
} from "@/components/custom/BreadcrumbNav";
import { cn } from "@/lib/utils";

export type PageHeaderProps = {
  /** Ikon kotak di kiri judul */
  icon?: LucideIcon;
  /** Judul halaman */
  title: string;
  /** Deskripsi di bawah judul */
  description?: string;
  /** Breadcrumb — ditampilkan di kanan atas */
  breadcrumb?: BreadcrumbNavItem[];
  /** Slot tombol aksi di kanan bawah (bisa Button, group Button, dll) */
  actions?: ReactNode;
  className?: string;
};

const PageHeader = ({
  icon: Icon,
  title,
  description,
  breadcrumb,
  actions,
  className,
}: PageHeaderProps) => {
  return (
    <div className={cn("space-y-3", className)}>
      {/* Breadcrumb di kanan atas */}
      {breadcrumb && breadcrumb.length > 0 && (
        <BreadcrumbNav items={breadcrumb} align="left" />
      )}

      {/* Icon + title + description (kiri) — actions (kanan) */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          {Icon && (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="size-6" />
            </div>
          )}
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {title}
            </h1>
            {description && (
              <p className="mt-0.5 text-sm text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        </div>

        {actions && (
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
