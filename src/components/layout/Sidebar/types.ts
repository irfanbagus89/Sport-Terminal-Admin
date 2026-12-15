import type { LucideIcon } from 'lucide-react'

export type SidebarSubItem = {
  to: string
  label: string
}

export type SidebarGroupEntry = {
  group: string
  icon: LucideIcon
  badge?: string
  items: SidebarSubItem[]
}

export type SidebarLinkEntry = {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

export type SidebarEntry = SidebarGroupEntry | SidebarLinkEntry

export type SidebarSectionData = {
  section: string | null
  entries: SidebarEntry[]
}