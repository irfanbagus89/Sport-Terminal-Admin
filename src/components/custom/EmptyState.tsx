
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RotateCw } from "lucide-react";

export interface EmptyStateProps {
  /** Judul utama, cth: "Produk Tidak Ditemukan" */
  title: string;
  /** Deskripsi di bawah judul */
  description?: string;
  /** Gambar/Ilustrasi (opsional). Jika kosong, akan pakai default SVG */
  image?: ReactNode;
  /** Label tombol aksi */
  actionLabel?: string;
  /** Callback saat tombol diklik */
  onAction?: () => void;
  /** Elemen tambahan (misal: tombol kedua atau link) */
  children?: ReactNode;
  className?: string;
}

/** Ilustrasi SVG default (Sepatu + Kaca Pembesar) */
const DefaultIllustration = () => (
  <svg
    width="200"
    height="150"
    viewBox="0 0 200 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="mx-auto mb-6 text-muted-foreground/50"
  >
    {/* Background Clouds */}
    <path
      d="M40 110C40 110 50 90 70 90C90 90 100 100 110 100C120 100 140 80 160 80C180 80 190 95 190 110H40Z"
      fill="currentColor"
      opacity="0.1"
    />
    {/* Shoe Silhouette */}
    <path
      d="M50 100H150C150 100 140 85 120 85C100 85 90 95 80 95C70 95 60 90 50 100Z"
      fill="currentColor"
      opacity="0.2"
    />
    {/* Magnifying Glass */}
    <circle cx="100" cy="60" r="30" stroke="#1e293b" strokeWidth="6" />
    <path
      d="M85 85L65 105"
      stroke="#1e293b"
      strokeWidth="10"
      strokeLinecap="round"
    />
    {/* Exclamation marks */}
    <path
      d="M60 30L55 20"
      stroke="#1e293b"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M70 25L75 15"
      stroke="#1e293b"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

const EmptyState = ({
  title,
  description,
  image,
  actionLabel,
  onAction,
  children,
  className,
}: EmptyStateProps) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-border bg-background px-6 py-16 text-center",
        className
      )}
    >
      {/* Ilustrasi */}
      {image ? image : <DefaultIllustration />}

      {/* Teks */}
      <h2 className="mb-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
        {title}
      </h2>
      {description && (
        <p className="mb-6 max-w-lg text-sm text-muted-foreground sm:text-base">
          {description}
        </p>
      )}

      {/* Tombol Aksi */}
      {actionLabel && onAction && (
        <Button
          onClick={onAction}
          className="mb-4 rounded-full bg-foreground text-background hover:bg-(--foreground)/90"
        >
          <RotateCw className="mr-2 size-4" />
          {actionLabel}
        </Button>
      )}

      {children}
    </div>
  );
};

export default EmptyState;