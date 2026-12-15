import { NavLink } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  to: string
  label: string
  /** Icon opsional — submenu di dalam grup biasanya tanpa icon */
  icon?: LucideIcon
  /** Cocokkan URL persis (dipakai untuk root route) */
  end?: boolean
  /** Indentasi untuk item di dalam grup */
  indent?: boolean
}

const SidebarItem = ({ to, label, icon: Icon, end = false, indent = false }: Props) => {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-lg py-2 text-sm transition-colors',
          indent ? 'pl-9 pr-3' : 'px-3',
          isActive
            ? 'bg-indigo-600 font-medium text-white'
            : 'text-slate-300 hover:bg-slate-800 hover:text-white',
        )
      }
    >
      {Icon && <Icon size={16} className="shrink-0" />}
      <span className="truncate">{label}</span>
    </NavLink>
  )
}

export default SidebarItem