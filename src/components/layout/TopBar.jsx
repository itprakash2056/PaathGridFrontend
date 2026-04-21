import { Bell, Sun, Moon, Search } from 'lucide-react'
import useAuthStore from '../../store/authStore'
import useThemeStore from '../../store/themeStore'

export default function TopBar({ collapsed }) {
  const { user } = useAuthStore()
  const { dark, toggle } = useThemeStore()

  return (
    <header className={`fixed top-0 right-0 ${collapsed ? 'left-16' : 'left-64'} h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 z-40 flex items-center justify-between px-6 transition-all duration-300`}>

      {/* Search */}
      <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 rounded-xl px-3 py-2 w-64">
        <Search size={15} className="text-slate-400" />
        <input
          placeholder="Search..."
          className="bg-transparent text-sm outline-none text-slate-600 dark:text-slate-300 placeholder:text-slate-400 w-full"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Dark mode */}
        <button
          onClick={toggle}
          className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-all"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-all">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2 pl-3 border-l border-slate-200 dark:border-slate-700">
          <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold">
            {user?.fullName?.charAt(0) ?? 'A'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{user?.fullName}</p>
            <p className="text-xs text-slate-400">{user?.role}</p>
          </div>
        </div>
      </div>
    </header>
  )
}