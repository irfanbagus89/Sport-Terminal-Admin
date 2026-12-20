import { useState } from "react";
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type TagMultiSelectProps = {
  /** Nilai terpilih */
  value: string[];
  /** Callback perubahan */
  onChange: (value: string[]) => void;
  /** Opsi preset (chips bisa dipilih) */
  options?: string[];
  /** Placeholder input */
  placeholder?: string;
  className?: string;
};

const TagMultiSelect = ({
  value,
  onChange,
  options = [],
  placeholder = "Tambah tag...",
  className,
}: TagMultiSelectProps) => {
  const [draft, setDraft] = useState("");

  const add = (tag: string) => {
    const t = tag.trim();
    if (!t || value.includes(t)) return;
    onChange([...value, t]);
    setDraft("");
  };

  const remove = (tag: string) => {
    onChange(value.filter((v) => v !== tag));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add(draft);
    } else if (e.key === "Backspace" && !draft && value.length > 0) {
      remove(value[value.length - 1]);
    }
  };

  const available = options.filter((o) => !value.includes(o));

  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-lg border border-input bg-transparent p-2",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {value.map((tag) => (
          <Badge
            key={tag}
            variant="secondary"
            className="gap-1 bg-primary/10 text-primary hover:bg-primary/10"
          >
            {tag}
            <button
              type="button"
              onClick={() => remove(tag)}
              className="rounded-full p-0.5 hover:bg-primary/20"
              aria-label={`Hapus ${tag}`}
            >
              <X className="size-3" />
            </button>
          </Badge>
        ))}
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={value.length === 0 ? placeholder : ""}
          className="h-7 min-w-24 flex-1 border-0 bg-transparent px-1 focus-visible:ring-0"
        />
      </div>

      {available.length > 0 && (
        <div className="flex flex-wrap gap-1.5 border-t border-border/60 pt-2">
          {available.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => add(opt)}
              className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              + {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TagMultiSelect;