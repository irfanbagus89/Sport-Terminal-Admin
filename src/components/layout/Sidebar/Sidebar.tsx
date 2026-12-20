import { useLocation } from "react-router-dom";
import { SportShoe } from "lucide-react";
import { NAV_ITEMS } from "./Nav_Item";
import SidebarSection from "./SidebarSection";
import SidebarMenuGroup from "./SidebarMenuGroup";
import SidebarItem from "./SidebarItem";

type Props = {
  brandName?: string;
  brandSubtitle?: string;
};

const Sidebar = ({
  brandName = "ShoeStore",
  brandSubtitle = "Admin Panel",
}: Props) => {
  const { pathname } = useLocation();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col bg-[#111a3a] text-slate-100">
      {/* Brand */}
      <div className="flex items-center gap-2 px-5 py-4">
        <SportShoe className="h-12 w-12 text-white" />
        <div className="pl-3">
          <p className="text-lg font-semibold leading-tight text-white">
            {brandName}
          </p>
          <p className="text-sm text-slate-400">{brandSubtitle}</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="no-scrollbar flex-1 overflow-y-auto px-3 pb-4">
        {NAV_ITEMS.map((sec, i) => (
          <SidebarSection key={i} title={sec.section ?? undefined}>
            {sec.entries.map((entry) => {
              if ("group" in entry) {
                const hasActive = entry.items.some(
                  (it) =>
                    pathname === it.to || pathname.startsWith(`${it.to}/`),
                );
                return (
                  <SidebarMenuGroup
                    key={`${entry.group}-${hasActive}`}
                    defaultOpen={hasActive}
                    active={hasActive}
                    {...entry}
                  />
                );
              }
              return <SidebarItem key={entry.to} {...entry} />;
            })}
          </SidebarSection>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
