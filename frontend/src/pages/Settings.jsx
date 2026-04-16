import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Bell, Shield, HelpCircle, LogOut, ArrowRight } from 'lucide-react'
import { Card, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog'
import { useAuth } from '../contexts/AuthContext'

const settingsItems = [
  { icon: './profil.png', label: 'Profil', path: '/settings/profile' },
  { icon: './zonawaktu.png', label: 'Atur Zona Waktu', path: '/settings/timezone' },
  { icon: './notif.png', label: 'Notifikasi', path: '/settings/notifications' },
  { icon: './tentang.png', label: 'Tentang Kami', path: '/settings/about' },
  { icon: './keluar.png', label: 'Keluar', path: null },
]

function Settings() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false)

  const handleItemClick = (item) => {
    if (item.label === 'Keluar') {
      setLogoutDialogOpen(true)
    } else if (item.path) {
      navigate(item.path)
    }
  }

  const handleLogout = () => {
    logout()
    setLogoutDialogOpen(false)
    navigate('/welcome')
  }

  return (
    <div className="p-5 flex flex-col gap-4 bg-[#F4FAF4]">
      <h1 className="text-green-950 text-[1.5em] font-semibold">Setelan</h1>

      <div className="flex flex-col gap-5">
        {settingsItems.map((item) => (
          <Card
            key={item.label}
            onClick={() => handleItemClick(item)}
            className="p-4 flex items-center gap-4 cursor-pointer hover:bg-green-50 transition-colors rounded-[20px]"
          >
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <img src={item.icon} alt={item.label} className="text-green-900" />
            </div>
            <div className="flex-1 text-left">
              <CardTitle className="text-base font-medium">{item.label}</CardTitle>
            </div>
            <ArrowRight className="w-5 h-5 text-green-950" />
          </Card>
        ))}
      </div>

      <Dialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
        <DialogContent 
          showClose={false}
          className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] rounded-2xl p-6"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center">
              <LogOut className="w-8 h-8 text-green-900" />
            </div>
            <p className="text-center text-black text-base font-medium font-['Poppins']">
              Apakah Anda yakin ingin keluar?
            </p>
            <div className="w-full flex flex-col gap-3">
              <Button
                onClick={handleLogout}
                className="w-full bg-green-900 hover:bg-green-800 text-white rounded-xl py-3"
              >
                Keluar
              </Button>
              <Button
                variant="outline"
                onClick={() => setLogoutDialogOpen(false)}
                className="w-full bg-white border-neutral-300 text-black rounded-xl py-3"
              >
                Batal
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Settings
