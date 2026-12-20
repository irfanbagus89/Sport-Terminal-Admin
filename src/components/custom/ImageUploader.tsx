import { useRef, useState } from "react";
import { GripVertical, Star, UploadCloud, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ImageUploaderProps = {
  /** Daftar URL / objectURL gambar */
  value: string[];
  /** Callback perubahan */
  onChange: (value: string[]) => void;
  /** Maksimal gambar */
  max?: number;
  /** Judul area drag */
  title?: string;
  /** Deskripsi */
  description?: string;
  /** Tampilkan badge "Utama" dan izinkan klik untuk set utama */
  enablePrimary?: boolean;
  className?: string;
};

const ImageUploader = ({
  value,
  onChange,
  max = 8,
  title = "Drag & drop gambar di sini",
  description = "atau klik untuk memilih file",
  enablePrimary = true,
  className,
}: ImageUploaderProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const remaining = Math.max(0, max - value.length);
    const urls = Array.from(files)
      .slice(0, remaining)
      .map((f) => URL.createObjectURL(f));
    onChange([...value, ...urls]);
  };

  const removeAt = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const setPrimary = (index: number) => {
    if (index === 0) return;
    const next = [...value];
    const [picked] = next.splice(index, 1);
    next.unshift(picked);
    onChange(next);
  };

  /** Pindah item dari from → to (reorder) */
  const moveItem = (from: number, to: number) => {
    if (from === to) return;
    const next = [...value];
    const [picked] = next.splice(from, 1);
    next.splice(to, 0, picked);
    onChange(next);
  };

  return (
    <div className={cn("space-y-3", className)}>
      {/* Drag & drop area untuk tambah file */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border/80 bg-muted/30 px-4 py-8 text-center transition-colors hover:border-primary/60 hover:bg-muted/50"
      >
        <UploadCloud className="size-8 text-primary" />
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
        <p className="text-[11px] text-muted-foreground">
          Format: JPG, PNG, WEBP • Maksimal 5MB per gambar
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple={max > 1}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Grid gambar — bisa drag untuk reorder, klik untuk set utama */}
      {value.length > 0 && (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {value.map((url, i) => {
            const isPrimary = i === 0;
            const isDragging = dragIndex === i;
            const isOver = overIndex === i && dragIndex !== i;

            return (
              <div
                key={`${url}-${i}`}
                draggable
                onDragStart={(e) => {
                  setDragIndex(i);
                  e.dataTransfer.effectAllowed = "move";
                  // diperlukan Firefox
                  e.dataTransfer.setData("text/plain", String(i));
                }}
                onDragEnter={(e) => {
                  e.preventDefault();
                  setOverIndex(i);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                }}
                onDragLeave={() => {
                  if (overIndex === i) setOverIndex(null);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const from = Number(e.dataTransfer.getData("text/plain"));
                  if (!Number.isNaN(from) && from !== i) {
                    moveItem(from, i);
                  }
                  setDragIndex(null);
                  setOverIndex(null);
                }}
                onDragEnd={() => {
                  setDragIndex(null);
                  setOverIndex(null);
                }}
                className={cn(
                  "group relative aspect-square cursor-grab overflow-hidden rounded-lg border active:cursor-grabbing",
                  isPrimary ? "border-primary" : "border-border/60",
                  isDragging && "opacity-40",
                  isOver && "ring-2 ring-primary ring-offset-1",
                )}
              >
                <img
                  src={url}
                  alt={`Gambar ${i + 1}`}
                  className="pointer-events-none h-full w-full select-none object-cover"
                />

                {/* Overlay klik untuk set utama */}
                {enablePrimary && (
                  <button
                    type="button"
                    onClick={() => setPrimary(i)}
                    className="absolute inset-0"
                    aria-label={
                      isPrimary ? "Gambar utama" : "Jadikan gambar utama"
                    }
                    title={
                      isPrimary
                        ? "Gambar utama"
                        : "Klik untuk jadikan gambar utama"
                    }
                  />
                )}

                {enablePrimary && isPrimary && (
                  <span className="pointer-events-none absolute left-1 top-1 inline-flex items-center gap-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground">
                    <Star className="size-2.5 fill-current" />
                    Utama
                  </span>
                )}

                {enablePrimary && !isPrimary && (
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                    Klik = Utama
                  </span>
                )}

                {/* Grip indikator */}
                <span className="pointer-events-none absolute bottom-1 left-1 rounded bg-background/80 p-0.5 text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                  <GripVertical className="size-3" />
                </span>

                {/* Hapus */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeAt(i);
                  }}
                  className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow transition-opacity group-hover:opacity-100"
                  aria-label="Hapus gambar"
                >
                  <X className="size-3" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;