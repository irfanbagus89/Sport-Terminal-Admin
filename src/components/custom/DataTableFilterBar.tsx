import type { ReactNode } from "react";
import { Filter, RotateCcw, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import DropDown from "@/components/custom/DropDown";
import { cn } from "@/lib/utils";

export type FilterOptionItem = {
  label: string;
  value: string;
};

export type FilterSelect = {
  key: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  items: readonly FilterOptionItem[];
};

export type DataTableFilterBarProps = {
  filters: FilterSelect[];
  /** Slot tambahan di kiri setelah dropdown (mis. DateRangeFilter) */
  extra?: ReactNode;
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  onReset?: () => void;
  onFilterClick?: () => void;
  filterLabel?: string;
  className?: string;
};

const DataTableFilterBar = ({
  filters,
  extra,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Cari produk...",
  onReset,
  onFilterClick,
  filterLabel = "Filter",
  className,
}: DataTableFilterBarProps) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl border border-border/60 bg-card p-3",
        "lg:flex-row lg:items-center lg:justify-between lg:gap-4",
        className,
      )}
    >
      {/* Kiri: semua filter dalam 1 baris (boleh scroll horizontal di layar sempit) */}
      <div className="flex min-w-0 items-center gap-2 overflow-x-auto no-scrollbar lg:flex-1">
        {filters.map((f) => {
          const activeLabel =
            f.items.find((it) => it.value === f.value)?.label ?? f.placeholder;
          return (
            <div key={f.key} className="shrink-0 border rounded-lg">
              <DropDown
                title={activeLabel}
                items={f.items.map((it) => ({
                  label: it.label,
                  onSelect: () => f.onChange(it.value),
                }))}
              />
            </div>
          );
        })}
        {extra && <div className="shrink-0">{extra}</div>}
      </div>

      {/* Kanan: search, reset, filter */}
      <div className="flex shrink-0 items-center gap-2">
        <div className="w-full sm:w-56">
          <Input
            iconLeft={<Search className="size-4" />}
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {onReset && (
          <Button
            variant="outline"
            onClick={onReset}
            className="gap-1.5 shrink-0"
          >
            <RotateCcw className="size-4" />
            Reset
          </Button>
        )}

        <Button onClick={onFilterClick} className="gap-1.5 shrink-0">
          <Filter className="size-4" />
          {filterLabel}
        </Button>
      </div>
    </div>
  );
};

export default DataTableFilterBar;
