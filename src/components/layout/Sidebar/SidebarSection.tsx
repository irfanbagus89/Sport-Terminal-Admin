import type { ReactNode } from 'react'

type Props = {
  title?: string
  children: ReactNode
}

const SidebarSection = ({ title, children }: Props) => {
  return (
    <div className="mb-2">
      {title && (
        <p className="px-3 pb-1 pt-3 text-[10px] font-semibold tracking-wider text-slate-500">
          {title}
        </p>
      )}
      <div className="flex flex-col gap-0.5">{children}</div>
    </div>
  )
}

export default SidebarSection