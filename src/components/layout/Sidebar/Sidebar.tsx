import { useLocation } from "react-router-dom";
import { SportShoe } from "lucide-react";
import { NAV_ITEMS } from "./Nav_Item";
import SidebarSection from "./SidebarSection";
import SidebarMenuGroup from "./SidebarMenuGroup";
import SidebarItem from "./SidebarItem";

type Props = {
  brandName?: string;
  brandSubtitle?: string;
  userName?: string;
  userRole?: string;
};

const Sidebar = ({
  brandName = "ShoeStore",
  brandSubtitle = "Admin Panel",
}: Props) =>{
  const { pathname } = useLocation();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col bg-slate-900 text-slate-100">
      {/* Brand */}
      <div className="flex items-center gap-2 px-5 py-4">
        <SportShoe className="w-12 h-12" />
        <div className="pl-4">
          <p className="text-lg font-semibold leading-tight">{brandName}</p>
          <p className="text-sm text-slate-400">{brandSubtitle}</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto no-scrollbar px-3 pb-4">
        {NAV_ITEMS.map((sec, i) => (
          <SidebarSection key={i} title={sec.section ?? undefined}>
            {sec.entries.map((entry) => {
              if ("group" in entry) {
                const hasActive = entry.items.some(
                  (it) => pathname === it.to || pathname.startsWith(`${it.to}/`)
                );
                return (
                  <SidebarMenuGroup
                    key={`${entry.group}-${hasActive}`}
                    defaultOpen={hasActive}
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
}

export default Sidebar