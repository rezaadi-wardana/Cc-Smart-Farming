import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import MobileLayout from './components/layout/MobileLayout'
import SplashScreen from './components/SplashScreen'
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Lands from './pages/Lands'
import Statistics from './pages/Statistics'
import Settings from './pages/Settings'
import Profile from './pages/Profile'
import TimezoneSettings from './pages/TimezoneSettings'
import NotificationSettings from './pages/NotificationSettings'
import Notifications from './pages/Notifications'
import AboutUs from './pages/AboutUs'
import LandDetail from './pages/LandDetail'

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-900"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/welcome" replace />
  }

  return children
}

function PublicRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-900"></div>
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/welcome" element={<PublicRoute><Welcome /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

      {/* Protected Routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <MobileLayout>
            <Home />
          </MobileLayout>
        </ProtectedRoute>
      } />
      <Route path="/lands" element={
        <ProtectedRoute>
          <MobileLayout>
            <Lands />
          </MobileLayout>
        </ProtectedRoute>
      } />
      <Route path="/lands/:id" element={
        <ProtectedRoute>
          <MobileLayout>
            <LandDetail />
          </MobileLayout>
        </ProtectedRoute>
      } />
      <Route path="/statistics" element={
        <ProtectedRoute>
          <MobileLayout>
            <Statistics />
          </MobileLayout>
        </ProtectedRoute>
      } />
      <Route path="/settings" element={
        <ProtectedRoute>
          <MobileLayout>
            <Settings />
          </MobileLayout>
        </ProtectedRoute>
      } />
      <Route path="/settings/profile" element={
        <ProtectedRoute>
          <MobileLayout>
            <Profile />
          </MobileLayout>
        </ProtectedRoute>
      } />
      <Route path="/settings/timezone" element={
        <ProtectedRoute>
          <MobileLayout>
            <TimezoneSettings />
          </MobileLayout>
        </ProtectedRoute>
      } />
      <Route path="/settings/notifications" element={
        <ProtectedRoute>
          <MobileLayout>
            <NotificationSettings />
          </MobileLayout>
        </ProtectedRoute>
      } />
      <Route path="/notifications" element={
        <ProtectedRoute>
          <MobileLayout>
            <Notifications />
          </MobileLayout>
        </ProtectedRoute>
      } />
      <Route path="/settings/about" element={
        <ProtectedRoute>
          <MobileLayout>
            <AboutUs />
          </MobileLayout>
        </ProtectedRoute>
      } />

      {/* Redirect unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  const [showSplash, setShowSplash] = useState(true)

  const handleSplashComplete = () => {
    setShowSplash(false)
  }

  return (
    <div className="max-w-[430px] mx-auto min-h-screen relative bg-green-50">
      <AuthProvider>
        <AnimatePresence mode="wait">
          {showSplash ? (
            <SplashScreen key="splash" onComplete={handleSplashComplete} />
          ) : (
            <AppRoutes key="app" />
          )}
        </AnimatePresence>
      </AuthProvider>
    </div>
  )
}

export default App
