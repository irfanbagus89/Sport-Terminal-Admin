import { useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import CustomPagination from "@/components/custom/CustomPagination";

export type CustomTableSortDirection = "asc" | "desc";

export type CustomTableSort = {
  key: string;
  direction: CustomTableSortDirection;
};

export type CustomTableColumn<T> = {
  /** Key unik kolom */
  key: string;
  /** Header — bisa string atau ReactNode */
  header: ReactNode;
  /** Render isi sel untuk satu baris */
  cell: (row: T) => ReactNode;
  /** Class tambahan untuk <td> */
  className?: string;
  /** Class tambahan untuk <th> */
  headerClassName?: string;
  /** Aktifkan sorting di header kolom ini */
  sortable?: boolean;
  /** Nilai untuk sorting — kalau tidak diisi, pakai (row as any)[key] */
  sortValue?: (row: T) => string | number;
};

export type CustomTableProps<T> = {
  columns: CustomTableColumn<T>[];
  data: T[];
  /** Fungsi untuk mendapatkan ID unik per baris */
  getRowId: (row: T) => string;
  /** Konten saat data kosong */
  emptyContent?: ReactNode;
  /** Aktifkan checkbox selection */
  enableSelection?: boolean;
  /** ID baris yang terpilih (controlled) */
  selectedIds?: string[];
  /** Callback perubahan selection */
  onSelectedIdsChange?: (ids: string[]) => void;
  /** Informasi jumlah data di kiri bawah */
  footerText?: ReactNode;
  /** Halaman aktif (1-based) */
  page?: number;
  /** Total halaman */
  totalPages?: number;
  /** Callback pindah halaman */
  onPageChange?: (page: number) => void;
  /** Sort aktif (controlled). Kalau diisi, sorting dilakukan oleh parent */
  sort?: CustomTableSort | null;
  /** Callback saat sort berubah */
  onSortChange?: (sort: CustomTableSort | null) => void;
  className?: string;
};

const CustomTable = <T,>({
  columns,
  data,
  getRowId,
  emptyContent,
  enableSelection = false,
  selectedIds = [],
  onSelectedIdsChange,
  footerText,
  page,
  totalPages,
  onPageChange,
  sort: sortProp,
  onSortChange,
  className,
}: CustomTableProps<T>) => {
  // Sort state internal kalau tidak controlled
  const [internalSort, setInternalSort] = useState<CustomTableSort | null>(null);
  const isControlled = sortProp !== undefined;
  const sort = isControlled ? sortProp : internalSort;

  const setSort = (next: CustomTableSort | null) => {
    if (!isControlled) setInternalSort(next);
    onSortChange?.(next);
  };

  const handleHeaderClick = (col: CustomTableColumn<T>) => {
    if (!col.sortable) return;
    if (!sort || sort.key !== col.key) {
      setSort({ key: col.key, direction: "asc" });
    } else if (sort.direction === "asc") {
      setSort({ key: col.key, direction: "desc" });
    } else {
      setSort(null);
    }
  };

  // Kalau uncontrolled, sort data di dalam
  const sortedData = useMemo(() => {
    if (isControlled || !sort) return data;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return data;

    const getVal = (row: T) =>
      col.sortValue ? col.sortValue(row) : (row as Record<string, unknown>)[col.key];

    const dir = sort.direction === "asc" ? 1 : -1;
    return [...data].sort((a, b) => {
      const va = getVal(a);
      const vb = getVal(b);
      if (va == null && vb == null) return 0;
      if (va == null) return -1;
      if (vb == null) return 1;
      if (typeof va === "number" && typeof vb === "number") {
        return (va - vb) * dir;
      }
      return String(va).localeCompare(String(vb), "id", { numeric: true }) * dir;
    });
  }, [data, columns, sort, isControlled]);

  const allChecked =
    sortedData.length > 0 &&
    sortedData.every((d) => selectedIds.includes(getRowId(d)));
  const someChecked =
    sortedData.some((d) => selectedIds.includes(getRowId(d))) && !allChecked;

  const toggleAll = () => {
    if (!onSelectedIdsChange) return;
    onSelectedIdsChange(allChecked ? [] : sortedData.map(getRowId));
  };

  const toggleOne = (id: string) => {
    if (!onSelectedIdsChange) return;
    onSelectedIdsChange(
      selectedIds.includes(id)
        ? selectedIds.filter((x) => x !== id)
        : [...selectedIds, id],
    );
  };

  const showFooter =
    footerText != null &&
    page != null &&
    totalPages != null &&
    onPageChange != null;

  const renderSortIcon = (col: CustomTableColumn<T>) => {
    if (!col.sortable) return null;
    const active = sort?.key === col.key;
    const Icon = !active
      ? ArrowUpDown
      : sort!.direction === "asc"
        ? ArrowUp
        : ArrowDown;
    return (
      <Icon
        className={cn(
          "ml-1 inline-block size-3.5 shrink-0",
          active ? "text-foreground" : "text-muted-foreground/60",
        )}
      />
    );
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-max border-separate border-spacing-0 text-sm">
          <thead>
            <tr className="bg-muted/40">
              {enableSelection && (
                <th className="w-12 border-b border-border/60 px-4 pb-3 text-left">
                  <div className="relative inline-flex">
                    <Checkbox
                      checked={allChecked}
                      onCheckedChange={toggleAll}
                      aria-label="Pilih semua"
                    />
                    {someChecked && (
                      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="h-0.5 w-2.5 rounded bg-primary-foreground" />
                      </span>
                    )}
                  </div>
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => handleHeaderClick(col)}
                  className={cn(
                    "whitespace-nowrap border-b border-border/60 px-4 pb-5 text-left text-md font-bold",
                    col.sortable && "cursor-pointer select-none hover:text-foreground",
                    col.headerClassName,
                  )}
                >
                  <span className="inline-flex items-center">
                    {col.header}
                    {renderSortIcon(col)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {sortedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (enableSelection ? 1 : 0)}
                  className="px-4 py-16 text-center text-sm text-muted-foreground"
                >
                  {emptyContent ?? "Belum ada data."}
                </td>
              </tr>
            ) : (
              sortedData.map((row) => {
                const id = getRowId(row);
                const checked = selectedIds.includes(id);
                return (
                  <tr
                    key={id}
                    className="group bg-background transition-colors hover:bg-muted/30 data-[state=selected]:bg-muted/40"
                    data-state={checked ? "selected" : undefined}
                  >
                    {enableSelection && (
                      <td className="border-b border-border/40 px-4 py-4 align-middle">
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => toggleOne(id)}
                          aria-label="Pilih baris"
                        />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={cn(
                          "border-b border-border/40 px-4 py-4 align-middle",
                          col.className,
                        )}
                      >
                        {col.cell(row)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {showFooter && (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border/60 px-4 py-4 sm:flex-row">
          <p className="text-xs text-muted-foreground">{footerText}</p>
          <CustomPagination
            page={page!}
            totalPages={totalPages!}
            onPageChange={onPageChange!}
          />
        </div>
      )}
    </div>
  );
};

export default CustomTable;