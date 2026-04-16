import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { userService } from '@/services/api'

const timezoneOptions = [
  { value: 'WIB', label: 'WIB - Waktu Indonesia Barat', description: 'UTC+7' },
  { value: 'WITA', label: 'WITA - Waktu Indonesia Tengah', description: 'UTC+8' },
  { value: 'WIT', label: 'WIT - Waktu Indonesia Timur', description: 'UTC+9' },
]

function TimezoneSettings() {
  const navigate = useNavigate()
  const [selectedTimezone, setSelectedTimezone] = useState('WIB')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    try {
      const response = await userService.getCurrent()
      setSelectedTimezone(response.data.data.timezone || 'WIB')
    } catch (error) {
      console.error('Error fetching user:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTimezoneChange = async (timezone) => {
    setSaving(true)
    try {
      await userService.update({ timezone })
      setSelectedTimezone(timezone)
    } catch (error) {
      console.error('Error updating timezone:', error)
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
          <h1 className="text-2xl font-semibold font-['Poppins'] text-black">Atur Zona Waktu</h1>
        </div>

        <div className="flex flex-col gap-4">
          {timezoneOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleTimezoneChange(option.value)}
              disabled={saving}
              className={`w-full p-4 bg-white rounded-2xl border flex items-center gap-4 transition-colors ${
                selectedTimezone === option.value
                  ? 'border-green-900 bg-green-50'
                  : 'border-neutral-300'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedTimezone === option.value
                    ? 'border-green-900'
                    : 'border-neutral-400'
                }`}
              >
                {selectedTimezone === option.value && (
                  <div className="w-3.5 h-3.5 bg-green-900 rounded-full" />
                )}
              </div>
              <div className="flex-1 text-left">
                <div className="text-black text-base font-medium font-['Poppins']">
                  {option.label}
                </div>
                <div className="text-neutral-500 text-sm font-normal font-['Poppins']">
                  {option.description}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TimezoneSettings
