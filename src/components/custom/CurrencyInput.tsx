
import { forwardRef } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface CurrencyInputProps
  extends Omit<React.ComponentProps<"input">, "onChange" | "value"> {
  /** Nilai mentah (hanya angka), e.g. "500000" */
  value: string;
  /** Callback saat nilai berubah, mengembalikan angka murni tanpa titik */
  onChange: (value: string) => void;
  className?: string;
}

const formatRupiah = (value: string) => {
  if (!value) return "";
  // Hanya ambil angka
  const number = value.replace(/[^0-9]/g, "");
  // Format dengan pemisah ribuan
  return new Intl.NumberFormat("id-ID").format(Number(number));
};

const CurrencyInput = forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ value, onChange, className, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      // Ambil nilai mentah tanpa titik, lalu kirim ke parent
      const rawValue = e.target.value.replace(/[^0-9]/g, "");
      onChange(rawValue);
    };

    return (
      <Input
        ref={ref}
        type="text"
        inputMode="numeric"
        value={formatRupiah(value)}
        onChange={handleChange}
        iconLeft={
          <span className="text-[13px] font-medium text-muted-foreground">
            Rp
          </span>
        }
        className={cn("text-[13px]", className)}
        {...props}
      />
    );
  }
);

CurrencyInput.displayName = "CurrencyInput";

export default CurrencyInput;