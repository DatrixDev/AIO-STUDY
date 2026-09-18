import { Navigate, Route, Routes } from 'react-router-dom'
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
  return (
    <div className="min-h-screen bg-[#f3f7f4] text-[#1b2b24]">
      <Sidebar />

      <main className="ml-[230px] min-h-screen">
        <Routes>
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
      </main>
    </div>
  )
}

export default App
