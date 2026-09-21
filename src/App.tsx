import { AnimatePresence, motion } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import AnalyticsPage from './pages/analytics'
import CalendarPage from './pages/calendar'
import DashboardPage from './pages/dashboard'
import FocusPage from './pages/focus'
import HabitsPage from './pages/habits'
import NotesPage from './pages/notes'
import PlannerPage from './pages/planner'
import QuizPage from './pages/quiz'
import SettingsPage from './pages/settings'
import TasksPage from './pages/tasks'

function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[#f3f7f4] text-[#1b2b24]">
      <Sidebar />

      <main className="min-h-screen px-3 py-3 pt-16 lg:ml-[230px] lg:px-4 lg:pt-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-screen"
          >
            <Routes location={location}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/planner" element={<PlannerPage />} />
              <Route path="/focus" element={<FocusPage />} />
              <Route path="/notes" element={<NotesPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/habits" element={<HabitsPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App
