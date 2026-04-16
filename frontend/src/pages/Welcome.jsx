import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

function Welcome() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[url(./tampilan_awal.png)] bg-cover bg-top flex flex-col">
      {/* Logo Section */}
      <div className="flex-1 flex flex-col items-center justify-center -mt-10">
        <div className="w-20 h-20 bg-white rounded-full border-2 border-green-900 flex items-center justify-center mb-4 bg-[url(./logo.png)] bg-cover bg-center">
        </div>
        <div className="text-center text-green-900 text-sm font-semibold font-['Poppins'] capitalize leading-tight">
          Crocodic<br />Smart Farming
        </div>
      </div>

      {/* Illustration placeholder */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-64 h-48 flex items-center justify-center">
          {/* <svg className="w-48 h-48 text-green-900/20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          </svg> */}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="pb-16 px-8">
        <div className="text-center text-green-900 text-lg font-semibold font-['Poppins'] capitalize leading-7 mb-8">
          Halo, Petani Cerdas!<br />Siap mengelola lahan hari ini?
        </div>

        <div className="flex flex-col gap-3 items-center">
          <Button
            onClick={() => navigate('/login')}
            variant="outline"
            className="w-44 h-12 rounded-full border-2 border-green-900 text-green-900 text-base font-semibold font-['Poppins'] hover:bg-green-50"
          >
            LOGIN
          </Button>
           <Button
            onClick={() => navigate('/login')}
            variant="outline"
            className="w-44 h-12 rounded-full border-2 bg-green-900 text-white text-base font-semibold font-['Poppins'] hover:bg-green-50"
          >
            REGISTER
          </Button>

        </div>
      </div>
    </div>
  )
}

export default Welcome
