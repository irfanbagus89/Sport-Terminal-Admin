import { Bell, Search, Sun, ChevronDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

type Props = {
  /** Placeholder search input */
  searchPlaceholder?: string
  /** Nama user di kanan atas */
  userName?: string
  /** Role user (subtitle di dropdown) */
  userRole?: string
  /** Callback saat search berubah */
  onSearch?: (query: string) => void
  /** Callback tombol notifikasi */
  onNotificationClick?: () => void
  /** Callback tombol theme */
  onThemeToggle?: () => void
  /** Callback klik profile / logout */
  onProfileClick?: () => void
  onLogout?: () => void
  className?: string
}

const Topbar = ({
  searchPlaceholder = 'Search anything... (Ctrl + K)',
  userName = 'Admin',
  userRole = 'Super Admin',
  onSearch,
  onNotificationClick,
  onThemeToggle,
  onProfileClick,
  onLogout,
  className,
}: Props) => {
  return (
    <header
      className={cn(
        'flex h-16 shrink-0 items-center justify-between border-b bg-white px-6',
        className,
      )}
    >
      {/* Search */}
      <div className="w-72">
        <Input
          iconLeft={<Search size={16} />}
          placeholder={searchPlaceholder}
          onChange={(e) => onSearch?.(e.target.value)}
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Notification */}
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          onClick={onNotificationClick}
          aria-label="Notifikasi"
        >
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
        </Button>

        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onThemeToggle}
          aria-label="Ganti tema"
        >
          <Sun size={18} />
        </Button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" className="gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                  {userName.slice(0, 2).toUpperCase()}
                </div>
                <span className="text-sm font-medium">{userName}</span>
                <ChevronDown size={14} className="text-muted-foreground" />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{userName}</span>
                <span className="text-xs text-muted-foreground">{userRole}</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={onProfileClick}>
              Profil
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onSelect={onLogout}>
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}

export default Topbar