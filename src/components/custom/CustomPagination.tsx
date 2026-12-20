// src/components/custom/CustomPagination.tsx
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Pagination as PaginationPrimitive,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationEllipsis,
} from '@/components/ui/pagination'

type PageCell = number | 'ellipsis'

/** Sisipan … sesuai pola desain: 1 2 3 … 52 */
const getPageCells = (totalPages: number, current: number): PageCell[] => {
  if (totalPages <= 6) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }
  if (current <= 3) {
    return [1, 2, 3, 4, 'ellipsis', totalPages]
  }
  if (current >= totalPages - 2) {
    return [1, 'ellipsis', totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
  }
  return [1, 'ellipsis', current - 1, current, current + 1, 'ellipsis', totalPages]
}

export interface CustomPaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
}

const baseBtn =
  'size-9 rounded-lg border border-border bg-background p-0 text-sm font-medium text-foreground transition-colors hover:bg-muted'

const activeBtn =
  'border-transparent bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground'

const CustomPagination = ({
  page,
  totalPages,
  onPageChange,
  className,
}: CustomPaginationProps) => {
  if (totalPages <= 1) return null

  const pageCells = getPageCells(totalPages, page)

  const handleClick = (e: React.MouseEvent, targetPage: number) => {
    e.preventDefault()
    onPageChange(targetPage)
  }

  return (
    <PaginationPrimitive className={cn(className)}>
      <PaginationContent className="gap-1.5">
        {/* Previous */}
        <PaginationItem>
          <PaginationLink
            href="#"
            onClick={(e) => handleClick(e, page - 1)}
            aria-label="Halaman sebelumnya"
            className={cn(baseBtn, page <= 1 && 'pointer-events-none opacity-50')}
          >
            <ChevronLeft className="size-4" />
          </PaginationLink>
        </PaginationItem>

        {/* Angka & ellipsis */}
        {pageCells.map((cell, index) =>
          cell === 'ellipsis' ? (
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
                className={cn(baseBtn, cell === page && activeBtn)}
              >
                {cell}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        {/* Next */}
        <PaginationItem>
          <PaginationLink
            href="#"
            onClick={(e) => handleClick(e, page + 1)}
            aria-label="Halaman berikutnya"
            className={cn(baseBtn, page >= totalPages && 'pointer-events-none opacity-50')}
          >
            <ChevronRight className="size-4" />
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </PaginationPrimitive>
  )
}

export default CustomPagination