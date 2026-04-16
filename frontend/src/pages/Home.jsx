import { useState, useEffect } from 'react'
import Tagline from '../components/home/Tagline'
import GreetingSection from '../components/home/GreetingSection'
import WeatherCard from '../components/home/WeatherCard'
import LandListSection from '../components/lands/LandListSection'
import LandDetailPanel from '../components/lands/LandDetailPanel'
import { userService, weatherService, landService } from '../services/api'

function Home() {
  const [user, setUser] = useState(null)
  const [weather, setWeather] = useState(null)
  const [lands, setLands] = useState([])
  const [selectedLand, setSelectedLand] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, weatherRes, landsRes] = await Promise.all([
          userService.getCurrent(),
          weatherService.getCurrent(),
          landService.getAll(),
        ])
        setUser(userRes.data.data)
        setWeather(weatherRes.data.data)
        setLands(landsRes.data.data)
        if (landsRes.data.data.length > 0) {
          setSelectedLand(landsRes.data.data[0])
        }
      } catch (error) {
        console.error('Error fetching data:', error)
        setUser({ name: 'Dian', avatar_url: './dian-pp.png' })
        setWeather({ location: 'Semarang, Indonesia', condition: 'Sunny', temperature: 23 })
        setLands([
          { id: 1, name: 'Lahan 1', size: 2, crop_type: 'Padi', auto_watering: true, auto_fertilizing: false, npk: 50, soil_temperature: 25, soil_ph: 7.5, soil_moisture: 5, env_temperature: 30, env_humidity: 25 },
          { id: 2, name: 'Lahan 2', size: 4, crop_type: 'Jagung', auto_watering: false, auto_fertilizing: true, npk: 45, soil_temperature: 27, soil_ph: 6.8, soil_moisture: 12, env_temperature: 32, env_humidity: 30 },
        ])
        setSelectedLand({ id: 1, name: 'Lahan 1', size: 2, crop_type: 'Padi', auto_watering: true, auto_fertilizing: false, npk: 50, soil_temperature: 25, soil_ph: 7.5, soil_moisture: 5, env_temperature: 30, env_humidity: 25 })
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleToggleWatering = async () => {
    if (!selectedLand) return
    try {
      await landService.toggleWatering(selectedLand.id)
      setSelectedLand(prev => ({ ...prev, auto_watering: !prev.auto_watering }))
      setLands(prev => prev.map(l => 
        l.id === selectedLand.id ? { ...l, auto_watering: !l.auto_watering } : l
      ))
    } catch (error) {
      setSelectedLand(prev => ({ ...prev, auto_watering: !prev.auto_watering }))
    }
  }

  const handleToggleFertilizing = async () => {
    if (!selectedLand) return
    try {
      await landService.toggleFertilizing(selectedLand.id)
      setSelectedLand(prev => ({ ...prev, auto_fertilizing: !prev.auto_fertilizing }))
      setLands(prev => prev.map(l => 
        l.id === selectedLand.id ? { ...l, auto_fertilizing: !l.auto_fertilizing } : l
      ))
    } catch (error) {
      setSelectedLand(prev => ({ ...prev, auto_fertilizing: !prev.auto_fertilizing }))
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-900"></div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5 py-4 bg-[#F4FAF4]">
      <Tagline />
      <GreetingSection user={user} />
      <WeatherCard weather={weather} />
      <LandListSection 
        lands={lands} 
        onViewDetail={setSelectedLand}
      />
      <LandDetailPanel 
        land={selectedLand}
        onToggleWatering={handleToggleWatering}
        onToggleFertilizing={handleToggleFertilizing}
      />
    </div>
  )
}

export default Home
