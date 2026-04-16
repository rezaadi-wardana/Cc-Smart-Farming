import TopStatusBar from './TopStatusBar'
import BottomNavigation from './BottomNavigation'

function MobileLayout({ children }) {
  return (
    <div className="max-w-[420px] mx-auto w-full min-h-screen bg-gray-50 flex flex-col relative">
      {/* <TopStatusBar /> */}
      {/* <div className="w-full h-12 pt-5 bg-white flex flex-col justify-start items-start"></div> */}
      <main className="flex-1 overflow-y-auto pb-24">
        {children}
      </main>
      <BottomNavigation />
    </div>
  )
}

export default MobileLayout
