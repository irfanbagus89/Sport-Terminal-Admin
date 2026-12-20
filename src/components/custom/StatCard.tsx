import type { LucideIcon } from "lucide-react";
import { ArrowUp, ArrowDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type StatCardTone = "primary" | "info" | "warning" | "rating";

export type StatCardProps = {
  /** Ikon di kotak kiri */
  icon: LucideIcon;
  /** Judul kecil di atas angka */
  title: string;
  /** Nilai utama (angka atau string terformat) */
  value: string | number;
  /** Persentase / nilai trend, mis. "12.5%" */
  trend?: string;
  /** Arah panah trend */
  trendDirection?: "up" | "down";
  /** Data sparkline (array angka). Jika kosong, tidak ditampilkan */
  sparkline?: number[];
  /** Warna tone ikon + trend + garis sparkline */
  tone?: StatCardTone;
  className?: string;
};

const TONE_MAP: Record<
  StatCardTone,
  {
    iconBg: string;
    iconColor: string;
    trend: string;
    stroke: string;
    fill: string;
  }
> = {
  primary: {
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
    trend: "text-emerald-600",
    stroke: "#6366f1",
    fill: "rgba(99,102,241,0.12)",
  },
  info: {
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    trend: "text-emerald-600",
    stroke: "#3b82f6",
    fill: "rgba(59,130,246,0.12)",
  },
  warning: {
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    trend: "text-red-500",
    stroke: "#f97316",
    fill: "rgba(249,115,22,0.12)",
  },
  rating: {
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    trend: "text-emerald-600",
    stroke: "#14b8a6",
    fill: "rgba(20,184,166,0.12)",
  },
};

const SPARK_W = 120;
const SPARK_H = 40;

const buildSparkline = (points: number[]) => {
  if (points.length < 2) return { line: "", area: "" };
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;

  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * SPARK_W;
    const y = SPARK_H - ((p - min) / range) * (SPARK_H - 6) - 3;
    return { x, y };
  });

  const line = coords
    .map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");
  const area = `0,${SPARK_H} ${line} ${SPARK_W},${SPARK_H}`;

  return { line, area };
};

const StatCard = ({
  icon: Icon,
  title,
  value,
  trend,
  trendDirection = "up",
  sparkline,
  tone = "primary",
  className,
}: StatCardProps) => {
  const colors = TONE_MAP[tone];
  const TrendIcon = trendDirection === "up" ? ArrowUp : ArrowDown;
  const { line, area } = sparkline
    ? buildSparkline(sparkline)
    : { line: "", area: "" };

  return (
    <Card
      className={cn(
        "flex flex-row items-center justify-between gap-4 px-3",
        className,
      )}
    >
      {/* Kiri: ikon + teks */}
      <div className="flex items-center gap-4">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            colors.iconBg,
          )}
        >
          <Icon className={cn("size-5", colors.iconColor)} />
        </div>

        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{title}</p>
          <p className="text-lg font-bold leading-tight text-foreground">
            {value}
          </p>
          {trend && (
            <p
              className={cn(
                "mt-0.5 flex items-center gap-0.5 text-xs font-medium",
                colors.trend,
              )}
            >
              <TrendIcon className="size-3" />
              {trend}
            </p>
          )}
        </div>
      </div>

      {/* Kanan: sparkline */}
      {sparkline && sparkline.length > 1 && (
        <svg
          viewBox={`0 0 ${SPARK_W} ${SPARK_H}`}
          className="h-10 w-24 shrink-0"
          preserveAspectRatio="none"
        >
          <polygon points={area} fill={colors.fill} />
          <polyline
            fill="none"
            stroke={colors.stroke}
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={line}
          />
        </svg>
      )}
    </Card>
  );
};

export default StatCard;
