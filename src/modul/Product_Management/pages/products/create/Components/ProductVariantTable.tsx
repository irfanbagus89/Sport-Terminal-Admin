import { Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { VariantRow } from "../schema";
import CurrencyInput from "@/components/custom/CurrencyInput";

export type ProductVariantTableProps = {
  rows: VariantRow[];
  onChange: (rows: VariantRow[]) => void;
};

const ProductVariantTable = ({ rows, onChange }: ProductVariantTableProps) => {
  const update = (id: string, patch: Partial<VariantRow>) => {
    onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const remove = (id: string) => {
    onChange(rows.filter((r) => r.id !== id));
  };

  if (rows.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
        Belum ada varian. Pilih nilai Ukuran & Warna lalu klik "Generate
        Varian".
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border/60">
      <table className="w-full min-w-max text-sm">
        <thead>
          <tr className="bg-muted/40">
            {[
              "Ukuran",
              "Warna",
              "SKU",
              "Barcode",
              "Harga Jual",
              "Stok Awal",
              "Min Stok",
              "",
            ].map((h) => (
              <th
                key={h}
                className="whitespace-nowrap border-b border-border/60 px-3 py-2 text-left text-xs font-semibold text-muted-foreground"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-border/40 last:border-0">
              <td className="px-3 py-2">
                <span className="inline-flex min-w-10 justify-center rounded-md bg-muted px-2 py-1 text-xs font-medium">
                  {r.size}
                </span>
              </td>
              <td className="px-3 py-2">
                <span className="inline-flex min-w-14 justify-center rounded-md bg-muted px-2 py-1 text-xs font-medium">
                  {r.color}
                </span>
              </td>
              <td className="px-3 py-2">
                <Input
                  value={r.sku ?? ""}
                  onChange={(e) => update(r.id, { sku: e.target.value })}
                  placeholder="SKU"
                  className="h-8 w-36"
                />
              </td>
              <td className="px-3 py-2">
                <Input
                  value={r.barcode ?? ""}
                  onChange={(e) => update(r.id, { barcode: e.target.value })}
                  placeholder="Barcode"
                  className="h-8 w-32"
                />
              </td>
              <td className="px-3 py-2">
                <CurrencyInput
                  value={r.price ?? ""}
                  onChange={(v) => update(r.id, { price: v })}
                  placeholder="0"
                  className="h-8 w-32"
                />
              </td>
              <td className="px-3 py-2">
                <Input
                  value={r.stock ?? ""}
                  onChange={(e) =>
                    update(r.id, {
                      stock: e.target.value.replace(/[^0-9]/g, ""),
                    })
                  }
                  placeholder="0"
                  inputMode="numeric"
                  className="h-8 w-20"
                />
              </td>
              <td className="px-3 py-2">
                <Input
                  value={r.minStock ?? ""}
                  onChange={(e) =>
                    update(r.id, {
                      minStock: e.target.value.replace(/[^0-9]/g, ""),
                    })
                  }
                  placeholder="0"
                  inputMode="numeric"
                  className="h-8 w-20"
                />
              </td>
              <td className="px-3 py-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(r.id)}
                  aria-label="Hapus varian"
                  className="size-7 text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductVariantTable;
