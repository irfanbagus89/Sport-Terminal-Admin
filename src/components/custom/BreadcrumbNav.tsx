import { Fragment } from 'react'
import { House, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Link } from 'react-router-dom'

export type BreadcrumbNavItem = {
  label: string
  /** Tanpa href = halaman aktif (tanpa link) */
  href?: string
  /** Ikon opsional; jika ada, menggantikan label saat dirender */
  icon?: LucideIcon
}

export interface BreadcrumbNavProps {
  /** Urut dari kiri; item tanpa href / item terakhir tampil sebagai halaman aktif */
  items: BreadcrumbNavItem[]
  /** Tambah ikon Home sebagai item pertama (link ke "/"), per desain */
  showHomeIcon?: boolean
  /** Perataan breadcrumb */
  align?: 'left' | 'right'
  className?: string
}

const HOME_HREF = '/'

type BreadcrumbEntry = BreadcrumbNavItem & { id: string }

const BreadcrumbNav = ({
  items,
  showHomeIcon = false,
  align = 'left',
  className,
}: BreadcrumbNavProps) => {
  if (items.length === 0) return null

  const entries: BreadcrumbEntry[] = items.map((item, index) => ({
    ...item,
    id: `${item.label}-${index}`,
  }))

  if (showHomeIcon) {
    entries.unshift({
      id: 'home',
      label: 'Beranda',
      href: HOME_HREF,
      icon: House,
    })
  }

  return (
    <Breadcrumb className={cn('text-sm', align === 'right' && 'flex justify-end', className)}>
      <BreadcrumbList
        className={cn(
          'gap-1.5',
          align === 'right' && 'justify-end',
        )}
      >
        {entries.map((entry, index) => {
          const isLast = index === entries.length - 1
          const Icon = entry.icon

          const content = Icon ? (
            <Icon className="size-3.5" aria-hidden="true" />
          ) : (
            entry.label
          )

          return (
            <Fragment key={entry.id}>
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className="font-medium text-primary">
                    {content}
                  </BreadcrumbPage>
                ) : entry.href ? (
                  <BreadcrumbLink
                    render={<Link to={entry.href} aria-label={entry.label} />}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {content}
                  </BreadcrumbLink>
                ) : (
                  <span className="text-muted-foreground">{content}</span>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator className="text-muted-foreground" />}
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default BreadcrumbNav