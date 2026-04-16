import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { IoLeaf, IoWater, IoSettings, IoNotifications, IoTime } from 'react-icons/io5'
import { FaThermometerHalf, FaFlask, FaWind, FaTint } from 'react-icons/fa'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'

const dummyNotifications = [
  { id: 1, land: 'Lahan 3', type: 'Suhu Tanah', message: 'Suhu tanah 37°C (Tinggi)', status: 'warning', time: '7 detik lalu', icon: 'temperature' },
  { id: 2, land: 'Lahan 6', type: 'NPK', message: 'Nitrogen 20 ppm (Rendah)', status: 'warning', time: '5 menit lalu', icon: 'npk' },
  { id: 3, land: 'Lahan 12', type: 'Kelembaban Lingkungan', message: 'Kelembapan lingkungan 65% (Normal)', status: 'normal', time: '35 menit lalu', icon: 'humidity' },
  { id: 4, land: 'Lahan 1', type: 'Penyiraman Otomatis', message: 'Penyiraman dijalankan 15 menit', status: 'info', time: '27 menit lalu', icon: 'watering' },
  { id: 5, land: 'Lahan 4', type: 'Pemupukan Otomatis', message: 'Pemupukan dijalankan 20 menit', status: 'info', time: '1 jam lalu', icon: 'fertilizing' },
  { id: 6, land: 'Lahan 2', type: 'pH Tanah', message: 'pH tanah 4.5 (Asam)', status: 'warning', time: '1 jam lalu', icon: 'ph' },
  { id: 7, land: 'Lahan 9', type: 'Kelembaban Tanah', message: 'Kelembapan tanah 60% (Normal)', status: 'normal', time: '2 jam lalu', icon: 'soil-moisture' },
  { id: 8, land: 'Lahan 11', type: 'Suhu Lingkungan', message: 'Suhu lingkungan 10°C (Rendah)', status: 'warning', time: '2 jam lalu', icon: 'env-temp' },
  { id: 9, land: 'Lahan 10', type: 'Pemupukan Otomatis', message: 'Pemupukan dijalankan 5 menit', status: 'info', time: '2 jam lalu', icon: 'fertilizing' },
  { id: 10, land: 'Lahan 7', type: 'NPK', message: 'Nitrogen 48 ppm (Normal)', status: 'normal', time: '2 jam lalu', icon: 'npk' },
  { id: 11, land: 'Lahan 6', type: 'Penyiraman Otomatis', message: 'Penyiraman dijalankan 30 menit', status: 'info', time: '3 jam lalu', icon: 'watering' },
  { id: 12, land: 'Lahan 5', type: 'Suhu Tanah', message: 'Suhu tanah 20°C (Normal)', status: 'normal', time: '3 jam lalu', icon: 'temperature' },
  { id: 13, land: 'Lahan 11', type: 'NPK', message: 'Nitrogen 17 ppm (Rendah)', status: 'warning', time: '3 jam lalu', icon: 'npk' },
  { id: 14, land: 'Lahan 7', type: 'Suhu Lingkungan', message: 'Suhu lingkungan 18°C (Normal)', status: 'normal', time: '3 jam lalu', icon: 'env-temp' },
  { id: 15, land: 'Lahan 3', type: 'Kelembaban Tanah', message: 'Kelembapan tanah 15% (Rendah)', status: 'warning', time: '5 jam lalu', icon: 'soil-moisture' },
]

const lands = ['Semua Lahan', 'Lahan 1', 'Lahan 2', 'Lahan 3', 'Lahan 4', 'Lahan 5', 'Lahan 6', 'Lahan 7', 'Lahan 8', 'Lahan 9', 'Lahan 10', 'Lahan 11', 'Lahan 12']

function Notifications() {
  const navigate = useNavigate()
  const [selectedLand, setSelectedLand] = useState('Semua Lahan')
  const [showLandPicker, setShowLandPicker] = useState(false)

  const filteredNotifications = selectedLand === 'Semua Lahan'
    ? dummyNotifications
    : dummyNotifications.filter(n => n.land === selectedLand)

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'temperature':
        return (
          <div className="w-9 h-9 flex items-center justify-center">
            <FaThermometerHalf className="w-6 h-6 text-rose-400" />
          </div>
        )
      case 'npk':
        return (
          <div className="w-9 h-9 flex items-center justify-center">
            <FaFlask className="w-6 h-6 text-green-600" />
          </div>
        )
      case 'humidity':
      case 'soil-moisture':
        return (
          <div className="w-9 h-9 flex items-center justify-center">
            <FaTint className="w-6 h-6 text-blue-400" />
          </div>
        )
      case 'watering':
        return (
          <div className="w-9 h-9 flex items-center justify-center">
            <IoWater className="w-6 h-6 text-cyan-500" />
          </div>
        )
      case 'fertilizing':
        return (
          <div className="w-9 h-9 flex items-center justify-center">
            <IoLeaf className="w-6 h-6 text-amber-700" />
          </div>
        )
      case 'ph':
        return (
          <div className="w-9 h-9 flex items-center justify-center">
            <FaFlask className="w-6 h-6 text-purple-500" />
          </div>
        )
      case 'env-temp':
        return (
          <div className="w-9 h-9 flex items-center justify-center">
            <FaWind className="w-6 h-6 text-gray-500" />
          </div>
        )
      default:
        return (
          <div className="w-9 h-9 flex items-center justify-center">
            <IoNotifications className="w-6 h-6 text-green-900" />
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-green-50 pb-24">
      <div className="p-4 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => navigate(-1)}
              className="hover:bg-green-100"
            >
              <ArrowLeft className="w-6 h-6 text-green-900" />
            </Button>
            <h1 className="text-2xl font-semibold font-['Poppins'] text-black">Notifikasi</h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/settings/notifications')}
            className="w-14 h-14 rounded-full bg-white shadow-sm"
          >
            <IoSettings className="w-7 h-7 text-green-900" />
          </Button>
        </div>

        {/* Land Filter */}
        <button
          onClick={() => setShowLandPicker(true)}
          className="w-full h-14 px-4 rounded-[10px] border border-green-900 flex items-center justify-between bg-white"
        >
          <span className="text-black text-base font-semibold font-['Poppins']">{selectedLand}</span>
          <div className="w-8 h-8 rounded-full border border-green-900 flex items-center justify-center bg-green-50">
            <ChevronDown className="w-4 h-4 text-green-900" />
          </div>
        </button>

        {/* Notifications List */}
        <div className="flex flex-col gap-4 overflow-y-auto">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className="w-full bg-white rounded-3xl border border-neutral-400 p-4 flex items-center gap-3"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-white rounded-full shadow-[0px_0px_4px_0px_rgba(31,78,32,1.00)] flex items-center justify-center flex-shrink-0">
                {getIcon(notification.icon)}
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col">
                <span className="text-black text-sm font-semibold font-['Poppins']">
                  {notification.land} – {notification.type}
                </span>
                <span className="text-black text-sm font-normal font-['Poppins']">
                  {notification.message} {notification.status === 'warning' && '⚠️'}
                </span>
                <div className="flex items-center gap-1.5 mt-1">
                  <IoTime className="w-3.5 h-3.5 text-green-900" />
                  <span className="text-black text-[10px] font-normal font-['Poppins']">
                    {notification.time}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {filteredNotifications.length === 0 && (
            <div className="text-center py-10 text-neutral-500">
              Tidak ada notifikasi untuk {selectedLand}
            </div>
          )}
        </div>
      </div>

      {/* Land Picker Dialog */}
      <Dialog open={showLandPicker} onOpenChange={setShowLandPicker}>
        <DialogContent 
          showClose={false}
          className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] rounded-2xl p-4 max-h-[400px] overflow-y-auto"
        >
          <h3 className="text-lg font-semibold text-green-900 mb-4">Pilih Lahan</h3>
          <div className="flex flex-col gap-2">
            {lands.map((land) => (
              <button
                key={land}
                onClick={() => {
                  setSelectedLand(land)
                  setShowLandPicker(false)
                }}
                className={`p-3 rounded-xl flex items-center justify-between transition-colors ${
                  selectedLand === land
                    ? 'bg-green-100 border border-green-900'
                    : 'bg-gray-50 border border-gray-200'
                }`}
              >
                <span className="font-medium text-black">{land}</span>
                {selectedLand === land && (
                  <div className="w-5 h-5 bg-green-900 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Notifications
