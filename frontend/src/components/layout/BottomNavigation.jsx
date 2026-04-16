import { useLocation, useNavigate } from 'react-router-dom'
import { Home, BarChart2, Map, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navItems = [
  { path: '/', label: 'Beranda', icon: Home },
  { path: '/statistics', label: 'Statistik', icon: BarChart2 },
  { path: '/lands', label: 'Lahan', icon: Map },
  { path: '/settings', label: 'Setelan', icon: Settings },
]

function BottomNavigation() {
  const location = useLocation()
  const navigate = useNavigate()

  const isPathActive = (path) => {
    if (path === '/settings') {
      return location.pathname === '/settings' || location.pathname.startsWith('/settings/')
    }
    return location.pathname === path
  }

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full  max-w-[390px] bg-white border-t border-gray-200">
      <div className="flex justify-around items-center py-2">
        {navItems.map((item) => {
          const isActive = isPathActive(item.path)
          const Icon = item.icon

          return (
            <Button
              key={item.path}
              variant="ghost"
              onClick={() => navigate(item.path)}
              className= {cn("flex flex-col items-center gap-1 px-4 py-2 h-auto hover:bg-transparent", 
                isActive ? 'mb-5 relative scale-125' : 'mb-0 scale-75')}
            >
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center",
                  isActive ? 'bg-green-900' : 'bg-transparent'
                )}
              >
                <Icon
                  className={cn(
                    "w-6 h-6",
                    isActive ? 'text-white' : 'text-neutral-400'
                  )}
                />
              </div>
              <span
                className={cn(
                  "text-sm font-medium",
                  isActive ? 'text-green-900' : 'text-neutral-400'
                )}
              >
                {item.label}
              </span>
            </Button>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNavigation
