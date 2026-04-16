import { Leaf, Wheat, ArrowRight, Carrot, Flame, Cherry, Sprout } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

function LandItemCard({ land, onViewDetail }) {
  const getCropIcon = (cropType) => {
    switch (cropType?.toLowerCase()) {
      case 'padi':
        return <Leaf className="w-4 h-4 text-white" />
      case 'jagung':
        return <Wheat className="w-4 h-4 text-white" />
      case 'kedelai':
        return <Sprout className="w-4 h-4 text-white" />
      case 'cabai':
        return <Flame className="w-4 h-4 text-white" />
      case 'tomat':
        return <Cherry className="w-4 h-4 text-white" />
      case 'wortel':
        return <Carrot className="w-4 h-4 text-white" />
      default:
        return <Leaf className="w-4 h-4 text-white" />
    }
  }

  return (
    <Card className="border-green-900/50 flex flex-col overflow-hidden p-0">
      <CardHeader className="p-3 pb-0 flex-row justify-between items-center space-y-0">
        <CardTitle className="text-sm">
          {land.name}
        </CardTitle>
        <div className="w-6 h-6 p-1 bg-green-900 rounded-full flex items-center justify-center">
          {getCropIcon(land.crop_type)}
        </div>
      </CardHeader>
      <CardContent className="px-3 pb-2 pt-2">
        <p className="text-black text-xs">Luas: {land.size} Ha</p>
        <p className="text-black text-xs">Tanaman: {land.crop_type}</p>
      </CardContent>
      <Button 
        onClick={onViewDetail}
        variant="secondary"
        className="w-full h-7 rounded-t-none rounded-b-xl flex items-center justify-between px-4 bg-[#7FD083]"
      >
        <span className="text-xs">Detail</span>
        <ArrowRight className="w-4 h-4" />
      </Button>
    </Card>
  )
}

export default LandItemCard
