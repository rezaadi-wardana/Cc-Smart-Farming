import { Signal, Wifi, Battery } from 'lucide-react'

function TopStatusBar() {
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  })

  return (
    <div className="w-full h-12 pt-5 bg-white flex flex-col justify-start items-start">
      <div className="w-full flex justify-between items-center px-4">
        <div className="flex-1 flex justify-start items-center">
          <span className="text-black text-base font-medium leading-5">
            {currentTime}
          </span>
        </div>
        <div className="w-32" />
        <div className="flex-1 flex justify-end items-center gap-1.5">
          <Signal className="w-4 h-4 text-black" />
          <Wifi className="w-4 h-4 text-black" />
          <Battery className="w-6 h-4 text-black" />
        </div>
      </div>
    </div>
  )
}

export default TopStatusBar
