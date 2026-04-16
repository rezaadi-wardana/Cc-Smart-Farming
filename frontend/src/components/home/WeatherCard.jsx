import { Sun, Cloud, CloudRain, ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/card'

function WeatherCard({ weather }) {
  const getWeatherIcon = (condition) => {
    switch (condition?.toLowerCase()) {
      case 'sunny':
        return <Sun className="w-10 h-10 text-yellow-500" />
      case 'cloudy':
        return <Cloud className="w-10 h-10 text-gray-500" />
      case 'rainy':
        return <CloudRain className="w-10 h-10 text-blue-500" />
      default:
        return <Sun className="w-10 h-10 text-yellow-500" />
    }
  }

  return (
    <Card className="mx-5 py-3.5 rounded-3xl border-0 shadow-sm">
      <div className="flex items-center justify-between px-4">
        <div className="w-16 h-14 flex items-center justify-center">
          {getWeatherIcon(weather?.condition)}
        </div>
        <div className="flex items-center flex-1">
          <div className="flex flex-col flex-1">
            <span className="text-green-900 text-sm font-medium">
              {weather?.location || 'Loading...'}
            </span>
            <span className="text-green-900 text-base font-semibold">
              {weather?.condition || '-'}
            </span>
          </div>
          <span className="text-green-900 text-2xl font-semibold">
            {weather?.temperature ?? '-'}°C
          </span>
        </div>
        <ArrowRight className="w-7 h-7 text-green-900 ml-2" />
      </div>
    </Card>
  )
}

export default WeatherCard
