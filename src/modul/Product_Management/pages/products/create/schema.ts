import { z } from "zod";

export const variantRowSchema = z.object({
  id: z.string(),
  size: z.string(),
  color: z.string(),
  sku: z.string().optional(),
  barcode: z.string().optional(),
  price: z.string().optional(),
  stock: z.string().optional(),
  minStock: z.string().optional(),
  warehouse: z.string().optional(),
});

export const productCreateSchema = z
  .object({
    name: z.string().min(1, "Nama produk wajib diisi").max(255),
    description: z.string().max(2000).optional().or(z.literal("")),
    sku: z.string().optional(),
    status: z.enum(["Aktif", "Draft", "Nonaktif"]),
    tags: z.array(z.string()).optional(),
    featured: z.boolean().optional(),

    category: z.string().min(1, "Kategori wajib dipilih"),
    brand: z.string().min(1, "Brand wajib dipilih"),
    sizes: z.array(z.string()).optional(),
    colors: z.array(z.string()).optional(),
    weight: z.string().optional(),
    dimensions: z
      .object({
        length: z.string().optional(),
        width: z.string().optional(),
        height: z.string().optional(),
      })
      .optional(),

    variants: z.array(variantRowSchema).optional(),

    costPrice: z.string().optional(),
    price: z.string().min(1, "Harga jual wajib diisi"),
    discountPrice: z.string().optional(),
    discountPeriod: z
      .object({
        from: z.date().optional(),
        to: z.date().optional(),
      })
      .optional(),
    tax: z.string().optional(),

    images: z.array(z.string()).optional(),
    detailImages: z.array(z.string()).optional(),
    videoUrl: z.string().optional(),
    altText: z.string().optional(),
  })
 

export type ProductCreateFormValues = z.infer<typeof productCreateSchema>;
export type VariantRow = z.infer<typeof variantRowSchema>;