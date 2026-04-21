import { NavLink, useNavigate } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import {
  LayoutDashboard, Building2, CreditCard, Receipt,
  Users, Settings, ChevronDown, LogOut, Menu, X,
  FileText, Wallet
} from 'lucide-react'
import { useState } from 'react'

const menu = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    path: '/'
  },
  {
    label: 'Clients',
    icon: Building2,
    children: [
      { label: 'All Clients',   path: '/clients' },
      { label: 'Add Client',    path: '/clients/add' },
    ]
  },
  {
    label: 'Billing',
    icon: Wallet,
    children: [
      { label: 'Billing Setup',   path: '/billing/setup' },
      { label: 'Client Billing',  path: '/billing/clients' },
      { label: 'Receipts',        path: '/billing/receipts' },
    ]
  },
  {
    label: 'Users',
    icon: Users,
    path: '/users'
  },
  {
    label: 'Settings',
    icon: Settings,
    path: '/settings'
  },
]

function MenuItem({ item, collapsed }) {
  const [open, setOpen] = useState(false)

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all text-sm"
        >
          <item.icon size={18} className="shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </>
          )}
        </button>
        {open && !collapsed && (
          <div className="ml-6 mt-1 space-y-0.5 border-l border-white/10 pl-3">
            {item.children.map(c => (
              <NavLink
                key={c.path}
                to={c.path}
                className={({ isActive }) =>
                  `block px-3 py-2 text-sm rounded-lg transition-all ${
                    isActive
                      ? 'bg-brand-600 text-white font-medium'
                      : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {c.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <NavLink
      to={item.path}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm ${
          isActive
            ? 'bg-brand-600 text-white font-medium'
            : 'text-slate-400 hover:text-white hover:bg-white/10'
        }`
      }
    >
      <item.icon size={18} className="shrink-0" />
      {!collapsed && <span>{item.label}</span>}
    </NavLink>
  )
}

export default function AdminSidebar({ collapsed, setCollapsed }) {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  return (
    <aside className={`${collapsed ? 'w-16' : 'w-64'} fixed left-0 top-0 h-screen bg-slate-900 dark:bg-slate-950 flex flex-col z-50 transition-all duration-300 border-r border-white/5`}>

      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm">PaathGrid</p>
              <p className="text-slate-500 text-xs">Admin Panel</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-all"
        >
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menu.map(item => (
          <MenuItem key={item.label} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* User */}
      <div className="border-t border-white/10 px-3 py-3 space-y-1">
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {user?.fullName?.charAt(0) ?? 'A'}
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate">{user?.fullName}</p>
              <p className="text-slate-500 text-xs truncate">{user?.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={() => { logout(); navigate('/login') }}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-white hover:bg-red-500/20 rounded-xl transition-all text-sm"
        >
          <LogOut size={18} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}