import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Bell } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { userService } from '@/services/api'

function NotificationSettings() {
  const navigate = useNavigate()
  const [notificationEnabled, setNotificationEnabled] = useState(true)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    try {
      const response = await userService.getCurrent()
      setNotificationEnabled(response.data.data.notification_enabled ?? true)
    } catch (error) {
      console.error('Error fetching user:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleToggle = async (checked) => {
    setSaving(true)
    try {
      await userService.update({ notification_enabled: checked })
      setNotificationEnabled(checked)
    } catch (error) {
      console.error('Error updating notification:', error)
      alert('Gagal menyimpan perubahan')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-900"></div>
      </div>
    )
  }

  return (
    <div className="min-h-full bg-green-50 pb-24">
      <div className="p-5 flex flex-col gap-7">
        <div className="flex items-center gap-5">
          <button
            onClick={() => navigate('/settings')}
            className="w-10 h-10 flex items-center justify-center"
          >
            <ArrowLeft className="w-6 h-6 text-green-900" />
          </button>
          <h1 className="text-2xl font-semibold font-['Poppins'] text-black">Notifikasi</h1>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-300 p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-neutral-200 rounded-full flex items-center justify-center">
              <Bell className="w-6 h-6 text-green-900" />
            </div>
            <div className="flex-1">
              <div className="text-black text-base font-semibold font-['Poppins']">
                Notifikasi
              </div>
              <div className="text-neutral-500 text-sm font-normal font-['Poppins']">
                Aktifkan notifikasi untuk menerima secara realtime
              </div>
            </div>
            <Switch
              checked={notificationEnabled}
              onCheckedChange={handleToggle}
              disabled={saving}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotificationSettings
