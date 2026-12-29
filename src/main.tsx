import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider, useApp } from './lib/store'
import { Ambient } from './components/Ambient'
import { AppShell } from './components/AppShell'
import { Toaster } from './components/ui'
import { Landing } from './pages/Landing'
import { Auth } from './pages/Auth'
import { Dashboard } from './pages/Dashboard'
import { DayPage } from './pages/DayPage'
import { WeekPage } from './pages/WeekPage'
import { Goals } from './pages/Goals'
import { PlanDetail, Plans } from './pages/Plans'
import { RoadmapDetail, Roadmaps } from './pages/Roadmaps'
import { Settings } from './pages/Settings'
import './styles/app.css'

function App() {
  const { theme, ready } = useApp()
  return (
    <>
      <Ambient theme={theme} />
      {ready && (
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Auth mode="login" />} />
          <Route path="/signup" element={<Auth mode="signup" />} />
          <Route path="/app" element={<AppShell />}>
            <Route index element={<Dashboard />} />
            <Route path="today" element={<DayPage offset={0} />} />
            <Route path="tomorrow" element={<DayPage offset={1} />} />
            <Route path="day/:date" element={<DayPage />} />
            <Route path="week" element={<WeekPage />} />
            <Route path="goals" element={<Goals />} />
            <Route path="plans" element={<Plans />} />
            <Route path="plans/:id" element={<PlanDetail />} />
            <Route path="roadmaps" element={<Roadmaps />} />
            <Route path="roadmaps/:id" element={<RoadmapDetail />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
      <Toaster />
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <AppProvider>
        <App />
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
)
