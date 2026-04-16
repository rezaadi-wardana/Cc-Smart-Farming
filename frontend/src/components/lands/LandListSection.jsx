import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import LandItemCard from './LandItemCard'

function LandListSection({ lands, onViewDetail }) {
  const navigate = useNavigate()

  return (
    <div className="px-5 flex flex-col gap-3.5">
      <div className="flex flex-col">
        <div className="flex justify-between items-center">
          <span className="text-green-900 text-base font-semibold">
            Lahan
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-green-900 text-sm font-medium">
            Jumlah : {lands?.length || 0} lahan
          </span>
          <Button 
            variant="ghost"
            onClick={() => navigate('/lands')}
            className="flex items-center text-green-900 text-sm font-medium h-auto p-0 hover:bg-transparent"
          >
            Semua Lahan
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {lands?.slice(0, 2).map((land) => (
          <LandItemCard 
            key={land.id} 
            land={land} 
            onViewDetail={() => navigate(`/lands/${land.id}`)}
          />
        ))}
      </div>
    </div>
  )
}

export default LandListSection
