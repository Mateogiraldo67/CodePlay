import { Outlet } from 'react-router-dom'
import { Sidebar } from '../../components/dashboard/Sidebar/Sidebar'

export function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#0D1B2A] relative overflow-hidden">
      {/* Background decorations - very subtle */}
      <div className="absolute inset-0 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5C518]/1 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-32 w-96 h-96 bg-[#CE1126]/1 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-[#003087]/1 rounded-full blur-3xl pointer-events-none" />

      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8 relative z-10">
        <Outlet />
      </main>
    </div>
  )
}
