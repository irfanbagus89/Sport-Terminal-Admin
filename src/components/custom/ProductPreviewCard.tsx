import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type ProductPreviewCardProps = {
  name: string;
  price: number;
  discountPrice?: number;
  stock?: number;
  rating?: number;
  reviewCount?: number;
  description?: string;
  image?: string;
  className?: string;
};

const formatRupiah = (v: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(v);

const stripHtml = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const ProductPreviewCard = ({
  name,
  price,
  discountPrice,
  stock = 0,
  rating = 0,
  reviewCount = 0,
  description,
  image,
  className,
}: ProductPreviewCardProps) => {
  const displayPrice =
    discountPrice && discountPrice > 0 ? discountPrice : price;
  const hasStock = stock > 0;
  const plainDesc = description ? stripHtml(description) : "";

  return (
    <Card className={cn("p-4", className)}>
      <div className="flex gap-4">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted">
          {image ? (
            <img
              src={image}
              alt={name}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-xs text-muted-foreground">No image</span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-bold text-foreground">
            {name || "Nama Produk"}
          </p>
          <p className="mt-1 text-lg font-bold text-primary">
            {price ? formatRupiah(displayPrice) : "Rp 0"}
          </p>

          <Badge
            variant="secondary"
            className={cn(
              "mt-1.5",
              hasStock
                ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                : "bg-red-100 text-red-700 hover:bg-red-100",
            )}
          >
            <span
              className={cn(
                "mr-1 inline-block h-1.5 w-1.5 rounded-full",
                hasStock ? "bg-emerald-500" : "bg-red-500",
              )}
            />
            Stok: {stock} pcs
          </Badge>
        </div>
      </div>

      {plainDesc && (
        <p className="mt-3 line-clamp-2 text-xs text-muted-foreground">
          {plainDesc}
        </p>
      )}

      <div className="mt-3 flex items-center gap-1 text-xs">
        <Star className="size-3.5 fill-amber-400 text-amber-400" />
        <span className="font-medium text-foreground">{rating.toFixed(1)}</span>
        <span className="text-muted-foreground">({reviewCount} ulasan)</span>
      </div>
    </Card>
  );
};

export default ProductPreviewCard;
