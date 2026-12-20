import { useMemo, useState } from "react";
import { Package, Plus, ShoppingBag, TrendingUp, Star } from "lucide-react";
import { toast } from "sonner";
import type { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PageHeader from "@/components/custom/PageHeader";
import StatCard from "@/components/custom/StatCard";
import DataTableFilterBar from "@/components/custom/DataTableFilterBar";
import DateRangeFilter, {
  type DatePreset,
} from "@/components/custom/DateRangeFilter";
import CustomTable from "@/components/custom/CustomTable";
import { createProductColumns } from "./Components/ProductTableColumns";
import {
  PRODUCTS,
  PRODUCT_BRANDS,
  PRODUCT_CATEGORIES,
  PRODUCT_STATUSES,
  PRODUCT_STOCKS,
} from "./data";
import type { Product } from "./types";
import { Link } from "react-router-dom";

const PAGE_SIZE = 7;

const ProductsPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [brand, setBrand] = useState("all");
  const [status, setStatus] = useState("all");
  const [stock, setStock] = useState("all");
  const [datePreset, setDatePreset] = useState<DatePreset>("all");
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const q = search.trim().toLowerCase();
      if (q && !`${p.name} ${p.sku} ${p.brand}`.toLowerCase().includes(q))
        return false;
      if (category !== "all" && p.category !== category) return false;
      if (brand !== "all" && p.brand !== brand) return false;
      if (status !== "all" && p.status !== status) return false;
      if (stock === "in" && p.stock === 0) return false;
      if (stock === "out" && p.stock !== 0) return false;

      if (dateRange?.from) {
        const created = new Date(p.createdAt);
        const from = new Date(dateRange.from);
        from.setHours(0, 0, 0, 0);
        if (created < from) return false;
        if (dateRange.to) {
          const to = new Date(dateRange.to);
          to.setHours(23, 59, 59, 999);
          if (created > to) return false;
        }
      }

      return true;
    });
  }, [search, category, brand, status, stock, dateRange]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const stats = useMemo(() => {
    const total = PRODUCTS.length;
    const active = PRODUCTS.filter((p) => p.status === "Aktif").length;
    const lowStock = PRODUCTS.filter((p) => p.stock > 0 && p.stock < 50).length;
    const avgRating = (
      PRODUCTS.reduce((s, p) => s + p.rating, 0) / (PRODUCTS.length || 1)
    ).toFixed(1);
    return { total, active, lowStock, avgRating };
  }, []);

  const columns = useMemo(
    () =>
      createProductColumns({
        onView: (p) => toast.info(`Lihat ${p.name}`),
        onEdit: (p) => toast.info(`Edit ${p.name}`),
        onDelete: (p) => toast.error(`Hapus ${p.name}?`),
      }),
    [],
  );

  const handleReset = () => {
    setSearch("");
    setCategory("all");
    setBrand("all");
    setStatus("all");
    setStock("all");
    setDatePreset("all");
    setDateRange(undefined);
    setPage(1);
  };

  const footerText = `Menampilkan ${
    filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  }–${Math.min(currentPage * PAGE_SIZE, filtered.length)} dari ${filtered.length} produk`;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Product Management"
        description="Kelola dan pantau seluruh produk"
        actions={
          <Link to={"/products/create"}>
            <Button className="gap-1.5 h-10">
              <Plus className="size-4" />
              Tambah Produk
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Package}
          title="Total Produk"
          value={stats.total}
          trend="12.5%"
          tone="primary"
          sparkline={[20, 35, 30, 45, 42, 60, 55, 70]}
        />
        <StatCard
          icon={ShoppingBag}
          title="Produk Aktif"
          value={stats.active}
          trend="11.2%"
          tone="info"
          sparkline={[30, 38, 35, 48, 42, 55, 60, 70]}
        />
        <StatCard
          icon={TrendingUp}
          title="Produk Stok Menipis"
          value={stats.lowStock}
          trend="8.7%"
          trendDirection="down"
          tone="warning"
          sparkline={[60, 50, 48, 40, 38, 30, 25, 20]}
        />
        <StatCard
          icon={Star}
          title="Rata-rata Rating"
          value={stats.avgRating}
          trend="0.2"
          tone="rating"
          sparkline={[40, 42, 45, 44, 47, 48, 50, 52]}
        />
      </div>

      <DataTableFilterBar
        filters={[
          {
            key: "category",
            placeholder: "Semua Kategori",
            value: category,
            onChange: setCategory,
            items: PRODUCT_CATEGORIES,
          },
          {
            key: "brand",
            placeholder: "Semua Brand",
            value: brand,
            onChange: setBrand,
            items: PRODUCT_BRANDS,
          },
          {
            key: "status",
            placeholder: "Semua Status",
            value: status,
            onChange: setStatus,
            items: PRODUCT_STATUSES,
          },
          {
            key: "stock",
            placeholder: "Stok: Semua",
            value: stock,
            onChange: setStock,
            items: PRODUCT_STOCKS,
          },
        ]}
        extra={
          <DateRangeFilter
            preset={datePreset}
            value={dateRange}
            onChange={(p, r) => {
              setDatePreset(p);
              setDateRange(r);
              setPage(1);
            }}
          />
        }
        searchValue={search}
        onSearchChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        onReset={handleReset}
        onFilterClick={() => toast.info("Filter lanjutan diklik")}
      />

      <Card>
        <CardContent className="p-0">
          <CustomTable<Product>
            columns={columns}
            data={paged}
            getRowId={(p) => p.id}
            enableSelection
            selectedIds={selectedIds}
            onSelectedIdsChange={setSelectedIds}
            emptyContent="Tidak ada produk yang cocok."
            footerText={footerText}
            page={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductsPage;
