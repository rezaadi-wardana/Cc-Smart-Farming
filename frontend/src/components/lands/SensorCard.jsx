import { Thermometer, Droplets, Leaf, Wind, Gauge } from 'lucide-react'
import { Card } from '@/components/ui/card'

function SensorCard({ label, value, icon }) {
  const getIcon = () => {
    switch (icon) {
      case 'npk':
        return <Leaf className="w-6 h-6 text-green-600" />
      case 'temperature':
        return <Thermometer className="w-6 h-6 text-red-400" />
      case 'ph':
        return <Gauge className="w-6 h-6 text-purple-400" />
      case 'moisture':
        return <Droplets className="w-6 h-6 text-amber-700" />
      case 'env-temp':
        return <Thermometer className="w-6 h-6 text-orange-400" />
      case 'env-humidity':
        return <Wind className="w-6 h-6 text-green-900" />
      default:
        return <Gauge className="w-6 h-6 text-gray-400" />
    }
  }

  return (
    <Card className="border-green-900/50 p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-9 h-9 flex items-center justify-center">
          {getIcon()}
        </div>
        <span className="text-green-900 text-base font-semibold">
          {label}
        </span>
      </div>
      <span className="text-green-900 text-base font-semibold">
        {value}
      </span>
    </Card>
  )
}

export default SensorCard
