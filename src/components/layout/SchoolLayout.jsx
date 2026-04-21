import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import SchoolSidebar from './SchoolSidebar'
import TopBar from './TopBar'

export default function SchoolLayout() {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 transition-colors">
      <SchoolSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className={`${collapsed ? 'ml-16' : 'ml-64'} transition-all duration-300`}>
        <TopBar collapsed={collapsed} setCollapsed={setCollapsed} />
        <main className="p-6 mt-16 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  )
}