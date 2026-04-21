import { useEffect, useState } from 'react'
import { getSchools } from '../../api/schoolApi'
import { School, Users, CreditCard, TrendingUp } from 'lucide-react'

const StatCard = ({ title, value, icon: Icon, color, sub }) => (
  <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
    <div className="flex items-center justify-between mb-4">
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
        <Icon size={22} className="text-white" />
      </div>
      <span className="text-xs text-green-500 font-medium bg-green-50 px-2 py-1 rounded-full">{sub}</span>
    </div>
    <p className="text-2xl font-bold text-slate-800">{value}</p>
    <p className="text-sm text-slate-500 mt-1">{title}</p>
  </div>
)

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, active: 0 })

  useEffect(() => {
    getSchools(1, 100).then(res => {
      const schools = res.data.data?.items ?? []
      setStats({
        total: schools.length,
        active: schools.filter(s => s.isActive).length
      })
    }).catch(() => {})
  }, [])

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Welcome back to PaathGrid Admin</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Schools" value={stats.total} icon={School} color="bg-indigo-500" sub="All time" />
        <StatCard title="Active Schools" value={stats.active} icon={TrendingUp} color="bg-green-500" sub="Active" />
        <StatCard title="Total Users" value="—" icon={Users} color="bg-blue-500" sub="Registered" />
        <StatCard title="Revenue" value="—" icon={CreditCard} color="bg-purple-500" sub="This month" />
      </div>
    </div>
  )
}