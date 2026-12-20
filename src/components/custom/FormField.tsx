import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FormFieldProps = {
  label: string;
  htmlFor?: string;
  /** Tandai field wajib */
  required?: boolean;
  /** Deskripsi kecil di bawah label */
  hint?: string;
  /** Pesan error */
  error?: string;
  /** Counter di kanan, mis. "14/255" */
  counter?: string;
  /** Slot kontrol form */
  children: ReactNode;
  className?: string;
};

const FormField = ({
  label,
  htmlFor,
  required = false,
  hint,
  error,
  counter,
  children,
  className,
}: FormFieldProps) => {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-end justify-between gap-2">
        <label
          htmlFor={htmlFor}
          className="text-sm font-medium text-foreground"
        >
          {label}
          {required && <span className="ml-0.5 text-destructive">*</span>}
        </label>
        {hint && !counter && (
          <span className="text-xs text-muted-foreground">{hint}</span>
        )}
      </div>

      {children}

      <div className="flex items-center justify-between gap-2">
        {error ? (
          <p className="text-xs text-destructive">{error}</p>
        ) : hint && counter ? (
          <p className="text-xs text-muted-foreground">{hint}</p>
        ) : (
          <span />
        )}
        {counter && (
          <span className="text-xs text-muted-foreground">{counter}</span>
        )}
      </div>
    </div>
  );
};

export default FormField;
