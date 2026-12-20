export type ProductCategory = 'Running' | 'Lifestyle' | 'Casual'
export type ProductStatus = 'Aktif' | 'Stok Habis'

export type Product = {
  id: string
  name: string
  sku: string
  category: ProductCategory
  brand: string
  price: number
  stock: number
  status: ProductStatus
  rating: number
  reviewCount: number
  createdAt: string
  image: string
}