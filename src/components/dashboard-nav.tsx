import { Link, useLocation } from '@tanstack/react-router'
import { Home, Package, Megaphone } from 'lucide-react'
import { cn } from '@/lib/utils'

export function DashboardNav() {
  const location = useLocation()

  const navItems = [
    {
      to: '/dashboard',
      label: 'Home',
      icon: Home,
      exact: true,
    },
    {
      to: '/dashboard/campaigns',
      label: 'Campaigns',
      icon: Megaphone,
    },
    {
      to: '/dashboard/products',
      label: 'Products',
      icon: Package,
    },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/80 backdrop-blur-lg pb-safe">
      <div className="flex items-center justify-around h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = item.exact
            ? location.pathname === item.to
            : location.pathname.startsWith(item.to)

          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'flex flex-col items-center justify-center w-full h-full space-y-1',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground transition-colors',
              )}
            >
              <item.icon
                className={cn('h-6 w-6', isActive && 'fill-current')}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
