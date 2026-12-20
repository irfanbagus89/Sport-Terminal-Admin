import { Edit, Trash2, Eye, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { CustomTableColumn } from "@/components/custom/CustomTable";
import { cn, formatDate, formatRupiah } from "@/lib/utils";
import type { Product } from "../types";


const CATEGORY_STYLES: Record<string, string> = {
  Running: "bg-indigo-100 text-indigo-700",
  Lifestyle: "bg-blue-100 text-blue-700",
  Casual: "bg-emerald-100 text-emerald-700",
};

const STATUS_STYLES: Record<string, string> = {
  Aktif: "bg-emerald-100 text-emerald-700 hover:bg-emerald-100",
  "Stok Habis": "bg-red-100 text-red-700 hover:bg-red-100",
};

const STATUS_DOT: Record<string, string> = {
  Aktif: "bg-emerald-500",
  "Stok Habis": "bg-red-500",
};

export type ProductColumnHandlers = {
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  onView?: (product: Product) => void;
};

export const createProductColumns = ({
  onEdit,
  onDelete,
  onView,
}: ProductColumnHandlers = {}): CustomTableColumn<Product>[] => [
  {
    key: "name",
    header: "Produk",
    sortable:true,
    cell: (p) => (
      <div className="flex items-center gap-3">
        <img
          src={p.image}
          alt={p.name}
          className="h-11 w-14 rounded-md object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            {p.name}
          </p>
          <p className="text-[11px] text-muted-foreground">SKU: {p.sku}</p>
        </div>
      </div>
    ),
  },
  {
    key: "category",
    header: "Kategori",
    sortable:true,
    cell: (p) => (
      <Badge
        variant="secondary"
        className={cn(CATEGORY_STYLES[p.category] ?? "bg-muted")}
      >
        {p.category}
      </Badge>
    ),
  },
  {
    key: "brand",
    header: "Brand",
    sortable:true,
    cell: (p) => <span className="text-sm font-medium">{p.brand}</span>,
  },
  {
    key: "price",
    header: "Harga",
    sortable:true,
    cell: (p) => (
      <span className="text-sm font-medium">{formatRupiah(p.price)}</span>
    ),
  },
  {
    key: "stock",
    header: "Stok",
    sortable:true,
    cell: (p) => (
      <span
        className={cn(
          "text-sm font-semibold",
          p.stock === 0
            ? "text-red-600"
            : p.stock < 50
              ? "text-orange-600"
              : "text-emerald-600",
        )}
      >
        {p.stock}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    sortable:true,
    cell: (p) => (
      <Badge
        variant="secondary"
        className={cn(STATUS_STYLES[p.status] ?? "bg-muted")}
      >
        <span
          className={cn(
            "mr-1 inline-block h-1.5 w-1.5 rounded-full",
            STATUS_DOT[p.status] ?? "bg-muted-foreground",
          )}
        />
        {p.status}
      </Badge>
    ),
  },
  {
    key: "rating",
    header: "Rating",
    sortable:true,
    cell: (p) => (
      <span className="flex items-center gap-1 text-sm">
        <span className="text-amber-500">★</span>
        <span className="font-medium">{p.rating.toFixed(1)}</span>
        <span className="text-xs text-muted-foreground">({p.reviewCount})</span>
      </span>
    ),
  },
  {
    key: "createdAt",
    header: "Dibuat Pada",
    sortable:true,
    cell: (p) => {
      const { date, time } = formatDate(p.createdAt);
      return (
        <div className="text-xs">
          <p className="font-medium">{date}</p>
          <p className="text-muted-foreground">{time}</p>
        </div>
      );
    },
  },
  {
    key: "actions",
    header: "Aksi",
    cell: (p) => (
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" size="icon" aria-label="Aksi">
              <MoreHorizontal className="size-4" />
            </Button>
          }
        />
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem
            onSelect={() => onView?.(p)}
            className="cursor-pointer"
          >
            <Eye className="size-4" />
            Lihat
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => onEdit?.(p)}
            className="cursor-pointer"
          >
            <Edit className="size-4" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => onDelete?.(p)}
            className="cursor-pointer"
          >
            <Trash2 className="size-4" />
            Hapus
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];
