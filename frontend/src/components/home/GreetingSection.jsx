import { useNavigate } from 'react-router-dom'
import { Bell } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'

function GreetingSection({ user }) {
  const navigate = useNavigate()
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 17) return 'Good Afternoon'
    return 'Good Evening'
  }

  const getInitials = (name) => {
    if (!name) return 'U'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <div className="flex justify-between items-center px-5">
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage 
            src={user?.avatar_url || 'https://placehold.co/53x53'} 
            alt={user?.name || 'User'} 
          />
          <AvatarFallback>{getInitials(user?.name)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="text-green-900 text-sm font-medium">
            {getGreeting()}
          </span>
          <span className="text-green-900 text-base font-semibold">
            {user?.name || 'User'}
          </span>
        </div>
      </div>
      <Button size="iconLg" className="h-14 w-14" onClick={() => navigate('/notifications')}>
        <Bell className="w-7 h-7" />
      </Button>
    </div>
  )
}

export default GreetingSection
