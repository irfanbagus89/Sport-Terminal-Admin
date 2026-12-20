import { useMemo, useState } from "react";
import {
  addDays,
  endOfDay,
  endOfMonth,
  format,
  startOfDay,
  startOfMonth,
} from "date-fns";
import { id as localeId } from "date-fns/locale";
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type DatePreset = "all" | "today" | "week" | "month" | "custom";

export type DateRangeFilterProps = {
  /** Preset yang aktif */
  preset: DatePreset;
  /** Rentang tanggal aktif (untuk preset atau custom) */
  value?: DateRange;
  /** Callback saat preset berubah (dan range ikut dihitung kalau preset selain custom) */
  onChange: (preset: DatePreset, range: DateRange | undefined) => void;
  className?: string;
};

const PRESET_LABEL: Record<DatePreset, string> = {
  all: "Semua Waktu",
  today: "Hari Ini",
  week: "1 minggu",
  month: "1 Bulan",
  custom: "Rentang Tanggal",
};

const DateRangeFilter = ({
  preset,
  value,
  onChange,
  className,
}: DateRangeFilterProps) => {
  const [openCalendar, setOpenCalendar] = useState(false);

  const label = useMemo(() => {
    if (preset !== "custom") return PRESET_LABEL[preset];
    if (!value?.from) return PRESET_LABEL.custom;
    const from = format(value.from, "d MMM yyyy", { locale: localeId });
    if (!value.to) return from;
    const to = format(value.to, "d MMM yyyy", { locale: localeId });
    return `${from} – ${to}`;
  }, [preset, value]);

  const handleSelectPreset = (p: DatePreset) => {
    const now = new Date();

    if (p === "all") {
      onChange("all", undefined);
      setOpenCalendar(false);
      return;
    }
    if (p === "today") {
      onChange("today", { from: startOfDay(now), to: endOfDay(now) });
      setOpenCalendar(false);
      return;
    }
    if (p === "week") {
      onChange("week", {
        from: startOfDay(addDays(now, -6)),
        to: endOfDay(now),
      });
      setOpenCalendar(false);
      return;
    }
    if (p === "month") {
      onChange("month", { from: startOfMonth(now), to: endOfMonth(now) });
      setOpenCalendar(false);
      return;
    }

    // custom — buka kalender, jangan tutup popover
    onChange("custom", value);
    setOpenCalendar(true);
  };

  const handleRangeSelect = (range: DateRange | undefined) => {
    onChange("custom", range);
    // Kalau sudah pilih from & to, tutup popover
    if (range?.from && range?.to) setOpenCalendar(false);
  };

  return (
    <Popover open={openCalendar} onOpenChange={setOpenCalendar}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className={cn(
              "h-10 justify-between gap-2 rounded-lg px-4 text-sm font-medium",
              className,
            )}
          >
            <CalendarIcon className="size-4 text-muted-foreground" />
            <span>{label}</span>
            <ChevronDown className="size-3.5 text-muted-foreground" />
          </Button>
        }
      />

      <PopoverContent align="start" className="w-auto p-0">
        {/* Menu preset di kiri, kalender di kanan (jika custom) */}
        <div className="flex">
          <div className="flex w-44 flex-col border-r p-1">
            {(["all", "today", "week", "month", "custom"] as DatePreset[]).map(
              (p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => handleSelectPreset(p)}
                  className={cn(
                    "rounded-md px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted",
                    preset === p && "bg-muted font-medium",
                  )}
                >
                  {PRESET_LABEL[p]}
                </button>
              ),
            )}
          </div>

          {preset === "custom" && (
            <div className="p-2">
              <Calendar
                mode="range"
                selected={value}
                onSelect={handleRangeSelect}
                numberOfMonths={2}
                locale={localeId}
                autoFocus
              />
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default DateRangeFilter;
