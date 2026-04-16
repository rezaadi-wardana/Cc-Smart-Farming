import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 1400),
      setTimeout(() => setPhase(3), 2200),
      setTimeout(() => setPhase(4), 3200),
      setTimeout(() => onComplete(), 3800),
    ]

    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 max-w-[430px] mx-auto flex items-center justify-center overflow-hidden z-50"
      initial={{ backgroundColor: '#f0fdf4' }}
      animate={{ 
        backgroundColor: phase >= 3 ? '#14532d' : '#f0fdf4'
      }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Brown Hole */}
      <motion.div
        className="absolute bg-yellow-950 rounded-[100%]"
        style={{ top: '55%' }}
        initial={{ width: 280, height: 90 }}
        animate={{
          width: phase >= 1 ? 3 : 280,
          height: phase >= 1 ? 2 : 90,
          opacity: phase >= 1 ? 0 : 1,
        }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      />

      {/* Logo Container */}
      <motion.div
        className="absolute flex items-center justify-center" 
        initial={{ y: 120, opacity: 0, scale: 0.8 }}
        animate={{
          y: phase === 0 ? 120 
             : phase === 1 ? -150 
             : phase === 2 ? 0 
             : 0,
          x: phase >= 3 ? -20 : 0,
          opacity: phase >= 1 ? 1 : 0,
          scale: phase >= 1 ? 1 : 0.8,
        }}
        transition={{ 
          duration: phase === 1 ? 0.5 : 0.6,
          ease: phase === 1 ? [0.34, 1.56, 0.64, 1] : 'easeInOut',
        }}
      >
        {/* Logo Circle */}
        <motion.div
          className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg bg-[url(./logo.png)] bg-cover bg-center"
          style={{ 
            border: '2px solid',
          }}
          animate={{
            borderColor: phase >= 3 ? '#ffffff' : '#14532d',
          }}
          transition={{ duration: 0.4 }}
        >
          {/* Inner gradient shape */}
          <motion.div 
            className="w-3 h-2.5 rounded-sm"
            style={{
              background: 'linear-gradient(to bottom, #16a34a, #0ea5e9)',
              boxShadow: '0px 0.5px 1px 0px rgba(0,187,255,1.00)',
            }}
          />
        </motion.div>

        {/* Text */}
        <AnimatePresence>
          {phase >= 3 && (
            <motion.div
              className="ml-4 overflow-hidden"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 200, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <motion.div
                className="text-white text-xl font-bold font-['Poppins'] uppercase leading-tight"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                Crocodic
                <br />
                Smart Farming
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Fade out to transition */}
      <AnimatePresence>
        {phase >= 4 && (
          <motion.div
            className="absolute inset-0 bg-green-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default SplashScreen
