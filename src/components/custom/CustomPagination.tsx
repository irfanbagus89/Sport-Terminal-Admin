
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Pagination as PaginationPrimitive,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationEllipsis,
} from "@/components/ui/pagination";

type PageCell = number | "ellipsis";

/** Sisipan … sesuai pola desain: 1 2 3 … 52 */
const getPageCells = (totalPages: number, current: number): PageCell[] => {
  if (totalPages <= 6) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (current <= 3) {
    return [1, 2, 3, 4, "ellipsis", totalPages];
  }
  if (current >= totalPages - 2) {
    return [
      1,
      "ellipsis",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }
  return [
    1,
    "ellipsis",
    current - 1,
    current,
    current + 1,
    "ellipsis",
    totalPages,
  ];
};

export interface CustomPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

const CustomPagination = ({
  page,
  totalPages,
  onPageChange,
  className,
}: CustomPaginationProps) => {
  // Tidak perlu render jika hanya 1 halaman
  if (totalPages <= 1) return null;

  const pageCells = getPageCells(totalPages, page);

  const handleClick = (e: React.MouseEvent, targetPage: number) => {
    e.preventDefault();
    onPageChange(targetPage);
  };

  return (
    <PaginationPrimitive className={cn("mt-2", className)}>
      <PaginationContent className="gap-1.5">
        {/* Tombol Previous */}
        <PaginationItem>
          <PaginationLink
            href="#"
            onClick={(e) => handleClick(e, page - 1)}
            aria-label="Halaman sebelumnya"
            className={cn(
              "size-9 border border-border p-0",
              page <= 1 && "pointer-events-none opacity-50"
            )}
          >
            <ChevronLeft className="size-4" />
          </PaginationLink>
        </PaginationItem>

        {/* Angka & Ellipsis */}
        {pageCells.map((cell, index) =>
          cell === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis className="size-9 text-muted-foreground" />
            </PaginationItem>
          ) : (
            <PaginationItem key={cell}>
              <PaginationLink
                href="#"
                isActive={cell === page}
                onClick={(e) => handleClick(e, cell)}
                aria-label={`Halaman ${cell}`}
                className={cn(
                  "size-9 border border-border p-0",
                  cell === page &&
                    "border-transparent bg-promo text-promo-foreground hover:bg-promo hover:text-promo-foreground"
                )}
              >
                {cell}
              </PaginationLink>
            </PaginationItem>
          )
        )}

        {/* Tombol Next */}
        <PaginationItem>
          <PaginationLink
            href="#"
            onClick={(e) => handleClick(e, page + 1)}
            aria-label="Halaman berikutnya"
            className={cn(
              "size-9 border border-border p-0",
              page >= totalPages && "pointer-events-none opacity-50"
            )}
          >
            <ChevronRight className="size-4" />
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </PaginationPrimitive>
  );
};

export default CustomPagination;
