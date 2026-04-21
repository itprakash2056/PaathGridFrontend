import { Bell, Search } from 'lucide-react'
import useAuthStore from '../../store/authStore'

export default function Navbar({ collapsed }) {
  const { user } = useAuthStore()

  return (
    <header className={`fixed top-0 right-0 ${collapsed ? 'left-16' : 'left-64'} transition-all duration-300 bg-white border-b border-slate-200 z-40 h-16 flex items-center justify-between px-6`}>
      
      {/* Search */}
      <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2 w-72">
        <Search size={16} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent text-sm outline-none text-slate-600 w-full"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-500 hover:text-slate-700">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
            {user?.fullName?.charAt(0) ?? 'A'}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700">{user?.fullName}</p>
            <p className="text-xs text-slate-400">{user?.role}</p>
          </div>
        </div>
      </div>
    </header>
  )
}