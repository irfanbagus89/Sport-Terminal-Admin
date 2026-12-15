import { Fragment } from "react";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

export type DropDownMenuItem = {
  label: string;
  /** Render menu item sebagai <Link>; diprioritaskan di atas onSelect */
  href?: string;
  onSelect?: () => void;
  disabled?: boolean;
  /** Diisi untuk menjadikan item ini submenu 1 tingkat */
  items?: DropDownMenuItem[];
};

export type DropDownMenuGroup = {
  label?: string;
  items: DropDownMenuItem[];
};

type DropDownProps = {
  title: string;
  /** Item flat untuk kasus umum; dipakai jika groups tidak diisi */
  items?: DropDownMenuItem[];
  /** Grup berlabel dengan separator otomatis antar grup */
  groups?: DropDownMenuGroup[];
  className?: string;
};

const itemClasses = "cursor-pointer px-2 py-1.5";

const triggerClasses =
  "inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground outline-none transition-colors hover:bg-accent data-[popup-open]:bg-accent data-open:bg-accent";

const renderItems = (items: DropDownMenuItem[]) =>
  items.map((item, index) =>
    item.items && item.items.length > 0 ? (
      <DropdownMenuSub key={`${item.label}-${index}`}>
        <DropdownMenuSubTrigger disabled={item.disabled}>
          {item.label}
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent className="w-auto min-w-40">
          {renderItems(item.items)}
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    ) : (
      <DropdownMenuItem
        key={`${item.label}-${index}`}
        onSelect={item.href ? undefined : item.onSelect}
        disabled={item.disabled}
        render={item.href ? <Link to={item.href} /> : undefined}
        className={itemClasses}
      >
        {item.label}
      </DropdownMenuItem>
    )
  );

const DropDown = ({ title, items, groups, className }: DropDownProps) => {
  if (
    !items?.length &&
    !groups?.some((group) => group.items.length > 0)
  ) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={cn(triggerClasses, className)}>
        {title}
        <ChevronDown className="size-3.5 shrink-0 transition-transform data-popup-open:rotate-180 data-open:rotate-180" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-auto min-w-44">
        {items && items.length > 0 && (
          <DropdownMenuGroup>{renderItems(items)}</DropdownMenuGroup>
        )}
        {groups?.map(
          (group, index) =>
            group.items.length > 0 && (
              <Fragment key={`${group.label ?? "group"}-${index}`}>
                {index > 0 || items?.length ? <DropdownMenuSeparator /> : null}
                <DropdownMenuGroup>
                  {group.label && (
                    <DropdownMenuLabel>{group.label}</DropdownMenuLabel>
                  )}
                  {renderItems(group.items)}
                </DropdownMenuGroup>
              </Fragment>
            )
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DropDown;
