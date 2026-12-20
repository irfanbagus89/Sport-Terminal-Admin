import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Ban,
  Check,
  Circle,
  ImageIcon,
  Info,
  Package,
  Plus,
  Save,
  Tag,
  Layers,
  ShoppingBag,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PageHeader from "@/components/custom/PageHeader";
import FormField from "@/components/custom/FormField";
import FormSection from "@/components/custom/FormSection";
import ImageUploader from "@/components/custom/ImageUploader";
import RadioPillGroup from "@/components/custom/RadioPillGroup";
import ProductPreviewCard from "@/components/custom/ProductPreviewCard";
import CurrencyInput from "@/components/custom/CurrencyInput";
import TagMultiSelect from "@/components/custom/TagMultiSelect";
import ProductVariantTable from "./Components/ProductVariantTable";
import {
  productCreateSchema,
  type ProductCreateFormValues,
  type VariantRow,
} from "./schema";
import { PRODUCT_CATEGORIES, PRODUCT_BRANDS } from "../data";

const DEFAULTS: ProductCreateFormValues = {
  name: "",
  description: "",
  sku: "",
  status: "Aktif",
  tags: [],
  featured: false,
  category: "",
  brand: "",
  sizes: [],
  colors: [],
  weight: "",
  dimensions: { length: "", width: "", height: "" },
  variants: [],
  costPrice: "",
  price: "",
  discountPrice: "",
  discountPeriod: undefined,
  tax: "",
  images: [],
  detailImages: [],
  videoUrl: "",
  altText: "",
};

const STATUS_OPTIONS = [
  { value: "Aktif", label: "Aktif", icon: Check },
  { value: "Draft", label: "Draft", icon: Circle },
  { value: "Nonaktif", label: "Nonaktif", icon: Ban },
];

const SIZE_OPTIONS = ["38", "39", "40", "41", "42", "43", "44"];
const COLOR_OPTIONS = ["Black", "White", "Red", "Blue", "Grey"];
const TAG_OPTIONS = ["Running", "Lifestyle", "Casual", "Basketball", "Sport"];

const ProductCreatePage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<ProductCreateFormValues>({
    resolver: zodResolver(productCreateSchema),
    defaultValues: DEFAULTS,
    mode: "onChange",
  });

  const values = useWatch({ control }) as ProductCreateFormValues;

  const categoryOptions = useMemo(
    () => PRODUCT_CATEGORIES.filter((c) => c.value !== "all"),
    [],
  );
  const brandOptions = useMemo(
    () => PRODUCT_BRANDS.filter((b) => b.value !== "all"),
    [],
  );

  const generateVariants = () => {
    const sizes = values.sizes ?? [];
    const colors = values.colors ?? [];
    if (sizes.length === 0 && colors.length === 0) {
      toast.error("Pilih minimal satu ukuran atau warna");
      return;
    }
    const rows: VariantRow[] = [];
    const push = (size: string, color: string) => {
      const id = `${size}-${color}`;
      if (rows.some((r) => r.id === id)) return;
      rows.push({ id, size, color });
    };
    if (sizes.length && colors.length) {
      sizes.forEach((s) => colors.forEach((c) => push(s, c)));
    } else if (sizes.length) {
      sizes.forEach((s) => push(s, "-"));
    } else {
      colors.forEach((c) => push("-", c));
    }
    setValue("variants", rows, { shouldValidate: true });
  };

  const onSubmit = async (data: ProductCreateFormValues) => {
    toast.success("Produk berhasil disimpan (demo)");
    console.log("submit", data);
    navigate("/products");
  };

  return (
    <div className="space-y-5">
      <PageHeader
        icon={Package}
        title="Tambah Produk"
        description="Isi informasi produk dengan lengkap dan akurat"
        breadcrumb={[
          { label: "Dashboard", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Create Product" },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="gap-1.5 h-10"
              render={<Link to="/products" />}
            >
              <ArrowLeft className="size-4" />
              Kembali
            </Button>
            <Button className="gap-1.5 h-10" onClick={handleSubmit(onSubmit)}>
              <Save className="size-4" />
              Simpan Produk
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* KIRI — form */}
        <div className="space-y-5 lg:col-span-2">
          {/* 1. Informasi Dasar */}
          <FormSection
            icon={Info}
            title="Informasi Dasar"
            description="Identitas dan deskripsi produk"
          >
            <div className="space-y-4">
              <FormField
                label="Nama Produk"
                required
                htmlFor="name"
                counter={`${(values.name ?? "").length}/255`}
                error={errors.name?.message}
              >
                <Input
                  id="name"
                  placeholder="Nike Air Max 270"
                  className="h-10"
                  {...register("name")}
                />
              </FormField>

              <FormField
                label="Deskripsi Produk"
                htmlFor="description"
                counter={`${(values.description ?? "").length}/2000`}
                error={errors.description?.message as string | undefined}
              >
                <Textarea
                  id="description"
                  rows={4}
                  placeholder="Deskripsi lengkap produk"
                  {...register("description")}
                />
              </FormField>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="SKU Produk" htmlFor="sku" hint="Opsional">
                  <Input
                    id="sku"
                    placeholder="AM270-BLK"
                    className="h-10"
                    {...register("sku")}
                  />
                </FormField>

                <FormField label="Produk Unggulan">
                  <div className="flex h-10 items-center">
                    <Switch
                      checked={values.featured ?? false}
                      onCheckedChange={(v) => setValue("featured", v)}
                    />
                    <span className="ml-2 text-sm text-muted-foreground">
                      Tampilkan di homepage
                    </span>
                  </div>
                </FormField>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Status Produk" required>
                  <RadioPillGroup
                    options={STATUS_OPTIONS}
                    value={values.status ?? "Aktif"}
                    onChange={(v) =>
                      setValue(
                        "status",
                        v as ProductCreateFormValues["status"],
                        { shouldValidate: true },
                      )
                    }
                  />
                </FormField>

                <FormField label="Tag Produk" hint="Tekan Enter untuk menambah">
                  <TagMultiSelect
                    value={values.tags ?? []}
                    onChange={(v) => setValue("tags", v)}
                    options={TAG_OPTIONS}
                    placeholder="Tambah tag..."
                  />
                </FormField>
              </div>
            </div>
          </FormSection>

          {/* 2. Kategori & Brand */}
          <FormSection
            icon={ShoppingBag}
            title="Kategori & Brand"
            description="Klasifikasi produk"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                label="Kategori"
                required
                error={errors.category?.message}
              >
                <select
                  className="h-10 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  {...register("category")}
                >
                  <option value="">Pilih kategori</option>
                  {categoryOptions.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Brand" required error={errors.brand?.message}>
                <select
                  className="h-10 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  {...register("brand")}
                >
                  <option value="">Pilih brand</option>
                  {brandOptions.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>
          </FormSection>

          {/* 3. Varian & Harga */}
          <FormSection
            icon={Layers}
            title="Varian & Harga"
            description="Ukuran, warna, SKU, harga dan stok"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Ukuran" hint="Pilih beberapa">
                  <TagMultiSelect
                    value={values.sizes ?? []}
                    onChange={(v) => setValue("sizes", v)}
                    options={SIZE_OPTIONS}
                    placeholder="Pilih ukuran..."
                  />
                </FormField>

                <FormField label="Warna" hint="Pilih beberapa">
                  <TagMultiSelect
                    value={values.colors ?? []}
                    onChange={(v) => setValue("colors", v)}
                    options={COLOR_OPTIONS}
                    placeholder="Pilih warna..."
                  />
                </FormField>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-foreground">
                  Tabel Varian
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={generateVariants}
                >
                  <Plus className="size-4" />
                  Generate Varian
                </Button>
              </div>

              <ProductVariantTable
                rows={values.variants ?? []}
                onChange={(rows) =>
                  setValue("variants", rows, { shouldValidate: true })
                }
              />
              {errors.variants?.message && (
                <p className="text-xs text-destructive">
                  {errors.variants.message as string}
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Berat (gram)" hint="Opsional">
                  <Input
                    inputMode="numeric"
                    placeholder="0"
                    className="h-10"
                    {...register("weight")}
                  />
                </FormField>
                <FormField label="Dimensi (cm)" hint="P × L × T">
                  <div className="grid grid-cols-3 gap-2">
                    <Input
                      placeholder="P"
                      className="h-10"
                      {...register("dimensions.length")}
                    />
                    <Input
                      placeholder="L"
                      className="h-10"
                      {...register("dimensions.width")}
                    />
                    <Input
                      placeholder="T"
                      className="h-10"
                      {...register("dimensions.height")}
                    />
                  </div>
                </FormField>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FormField label="Harga Modal" hint="Internal">
                  <CurrencyInput
                    value={values.costPrice ?? ""}
                    onChange={(v) => setValue("costPrice", v)}
                    placeholder="0"
                  />
                </FormField>
                <FormField
                  label="Harga Jual"
                  required
                  error={errors.price?.message}
                >
                  <CurrencyInput
                    value={values.price ?? ""}
                    onChange={(v) =>
                      setValue("price", v, { shouldValidate: true })
                    }
                    placeholder="0"
                  />
                </FormField>
                <FormField label="Harga Diskon">
                  <CurrencyInput
                    value={values.discountPrice ?? ""}
                    onChange={(v) => setValue("discountPrice", v)}
                    placeholder="0"
                  />
                </FormField>
              </div>
            </div>
          </FormSection>

          {/* 4. Media */}
          <FormSection
            icon={ImageIcon}
            title="Media"
            description="Gambar produk dan galeri"
          >
            <div className="space-y-4">
              <FormField
                label="Gambar Produk"
                required
                hint="Gambar pertama otomatis jadi gambar utama"
              >
                <ImageUploader
                  value={values.images ?? []}
                  onChange={(v) =>
                    setValue("images", v, { shouldValidate: true })
                  }
                  max={8}
                  title="Drag & drop gambar di sini"
                  description="atau klik untuk memilih file"
                />
              </FormField>
            </div>
          </FormSection>
        </div>

        {/* KANAN — preview */}
        <div className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <Card className="p-4">
            <CardHeader className="p-0">
              <CardTitle className="flex items-center gap-2 text-sm">
                <ImageIcon className="size-4 text-primary" />
                Gambar Produk
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Pratinjau gambar yang sudah diupload
              </p>
            </CardHeader>
            <CardContent className="mt-3 p-0">
              {(values.images ?? []).length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border/80 bg-muted/30 px-4 py-8 text-center">
                  <ImageIcon className="size-6 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    Belum ada gambar. Upload di bagian Media.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {(values.images ?? []).map((url, i) => (
                    <div
                      key={`${url}-${i}`}
                      className={
                        "relative aspect-square overflow-hidden rounded-lg border " +
                        (i === 0 ? "border-primary" : "border-border/60")
                      }
                    >
                      <img
                        src={url}
                        alt={`Gambar ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                      {i === 0 && (
                        <span className="absolute left-1 top-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground">
                          Utama
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="p-4">
            <CardHeader className="p-0">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Tag className="size-4 text-primary" />
                Preview Produk
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Tampilan produk di toko
              </p>
            </CardHeader>
            <CardContent className="mt-3 p-0">
              <ProductPreviewCard
                name={values.name ?? ""}
                price={Number(values.price || 0)}
                discountPrice={Number(values.discountPrice || 0)}
                stock={(values.variants ?? []).reduce(
                  (s, v) => s + Number(v.stock || 0),
                  0,
                )}
                description={values.description ?? ""}
                image={(values.images ?? [])[0]}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductCreatePage;
