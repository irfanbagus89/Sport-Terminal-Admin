import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type RadioPillOption = {
  value: string;
  label: string;
  icon?: LucideIcon;
};

export type RadioPillGroupProps = {
  options: RadioPillOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

const RadioPillGroup = ({
  options,
  value,
  onChange,
  className,
}: RadioPillGroupProps) => {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {options.map((opt) => {
        const Icon = opt.icon;
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium transition-colors",
              active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:bg-muted",
            )}
          >
            {Icon && <Icon className="size-4" />}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};

export default RadioPillGroup;
