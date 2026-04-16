import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import SensorCard from './SensorCard'

function LandDetailPanel({ land, onToggleWatering, onToggleFertilizing }) {
  const navigate = useNavigate()

  if (!land) return null

  const sensors = [
    { label: 'NPK', value: `${land.npk || 0}ppm`, icon: 'npk' },
    { label: 'Suhu Tanah', value: `${land.soil_temperature || 0}°C`, icon: 'temperature' },
    { label: 'pH Tanah', value: `${land.soil_ph || 0}`, icon: 'ph' },
    { label: 'Kelembaban Tanah', value: `${land.soil_moisture || 0}%`, icon: 'moisture' },
    { label: 'Suhu Lingkungan', value: `${land.env_temperature || 0}°C`, icon: 'env-temp' },
    { label: 'Kelembaban Lingkungan', value: `${land.env_humidity || 0}%`, icon: 'env-humidity' },
  ]

  return (
    <Card className="mx-5 border-green-900 flex flex-col gap-2.5 p-4">
      <CardTitle>{land.name}</CardTitle>
      
      <div className="flex gap-2.5">
        <div className="flex-1 bg-green-50 rounded-lg border border-green-900/10 p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-[url(keran.png)] rounded"  />
            <span className="text-black text-xs">
              Penyiraman<br />Otomatis
            </span>
          </div>
          <Switch 
            checked={land.auto_watering} 
            onCheckedChange={onToggleWatering}
          />
        </div>
        <div className="flex-1 bg-green-50 rounded-lg border border-green-900/10 p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5  bg-[url(pupuk.png)]  rounded" />
            <span className="text-black text-xs">
              Pemupukan<br />Otomatis
            </span>
          </div>
          <Switch 
            checked={land.auto_fertilizing} 
            onCheckedChange={onToggleFertilizing}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {sensors.map((sensor) => (
          <SensorCard
            key={sensor.label}
            label={sensor.label}
            value={sensor.value}
            icon={sensor.icon}
          />
        ))}
      </div>

      <Button 
        onClick={() => navigate(`/lands/${land.id}`)}
        size="lg"
        className="w-full py-4 gap-4"
      >
        <span className="text-base font-semibold">
          Lihat Detail Lahan
        </span>
        <ArrowRight className="w-5 h-5" />
      </Button>
    </Card>
  )
}

export default LandDetailPanel
