import { Navigate, Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import CalendarPage from './pages/calendar'
import DashboardPage from './pages/dashboard'
import PlannerPage from './pages/planner'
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
