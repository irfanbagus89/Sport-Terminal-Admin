import { ChevronDown } from 'lucide-react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import SidebarItem from './SidebarItem'
import type { SidebarGroupEntry } from './types'

type Props = SidebarGroupEntry & {
  /** Buka panel secara default saat mount (dipakai untuk auto-open grup aktif) */
  defaultOpen?: boolean
}

const SidebarMenuGroup = ({
  group,
  icon: Icon,
  items,
  defaultOpen = false,
}: Props) => {
  return (
    <Collapsible defaultOpen={defaultOpen} className="group/group">
      <CollapsibleTrigger
        render={
          <Button
            variant="ghost"
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium',
              'text-slate-200 hover:bg-slate-800 hover:text-white',
            )}
          >
            <Icon size={16} className="shrink-0 text-slate-400" />
            <span className="flex-1 truncate text-left">{group}</span>
            
            <ChevronDown
              size={14}
              className="shrink-0 text-slate-400 transition-transform group-data-[panel-open]/group:rotate-180"
            />
          </Button>
        }
      />
      <CollapsibleContent>
        {items.length === 0 ? (
          <p className="py-2 pl-9 pr-3 text-xs text-slate-500">
            Belum ada menu
          </p>
        ) : (
          <div className="mt-0.5 flex flex-col gap-0.5">
            {items.map((it) => (
              <SidebarItem key={it.to} {...it} indent />
            ))}
          </div>
        )}
      </CollapsibleContent>
    </Collapsible>
  )
}

export default SidebarMenuGroup