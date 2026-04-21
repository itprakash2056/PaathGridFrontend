import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSchools, toggleSchoolActive } from '../../api/schoolApi'
import { Plus, Search, Eye, ToggleLeft, ToggleRight, Loader2 } from 'lucide-react'

export default function SchoolList() {
  const navigate = useNavigate()
  const [schools, setSchools] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const pageSize = 10

  const fetchSchools = async () => {
    setLoading(true)
    try {
      const res = await getSchools(page, pageSize, search)
      setSchools(res.data.data?.items ?? [])
      setTotal(res.data.data?.totalCount ?? 0)
    } catch {}
    finally { setLoading(false) }
  }

  useEffect(() => { fetchSchools() }, [page, search])

  const handleToggle = async (id) => {
    await toggleSchoolActive(id)
    fetchSchools()
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Schools</h1>
          <p className="text-slate-500 text-sm mt-1">Manage all registered schools</p>
        </div>
        <button
          onClick={() => navigate('/schools/add')}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
        >
          <Plus size={16} />
          Add School
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 mb-4">
        <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2 w-80">
          <Search size={16} className="text-slate-400" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search schools..."
            className="bg-transparent text-sm outline-none text-slate-600 w-full"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin text-indigo-600" />
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {['#', 'School Name', 'Code', 'Phone', 'Type', 'License End', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-slate-600 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {schools.map((s, i) => (
                <tr key={s.id} className="hover:bg-slate-50 transition-all">
                  <td className="px-4 py-3 text-slate-500">{(page - 1) * pageSize + i + 1}</td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-slate-800">{s.schoolName}</p>
                      <p className="text-xs text-slate-400">{s.contactEmail}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-xs font-medium">
                      {s.schoolCode}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{s.schoolPhone}</td>
                  <td className="px-4 py-3 text-slate-600">{s.schoolType}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {s.licenseEndDate ? new Date(s.licenseEndDate).toLocaleDateString() : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      s.isActive
                        ? 'bg-green-50 text-green-700'
                        : 'bg-red-50 text-red-600'
                    }`}>
                      {s.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate(`/schools/${s.id}`)}
                        className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        onClick={() => handleToggle(s.id)}
                        className={`p-1.5 rounded ${
                          s.isActive
                            ? 'text-green-600 hover:bg-green-50'
                            : 'text-slate-400 hover:bg-slate-100'
                        }`}
                      >
                        {s.isActive ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {schools.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-slate-400">
                    No schools found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        {total > pageSize && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100">
            <p className="text-sm text-slate-500">
              Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, total)} of {total}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg disabled:opacity-40 hover:bg-slate-50"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(p => p + 1)}
                disabled={page * pageSize >= total}
                className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg disabled:opacity-40 hover:bg-slate-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}