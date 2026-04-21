import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import useAuthStore from './store/authStore'

import Login           from './pages/auth/Login'
import ForgotPassword  from './pages/auth/ForgotPassword'
import ResetPassword   from './pages/auth/ResetPassword'
import ChangePassword  from './pages/auth/ChangePassword'

import AdminLayout     from './components/layout/AdminLayout'
import SchoolLayout    from './components/layout/SchoolLayout'

import Dashboard       from './pages/admin/Dashboard'
import ClientList      from './pages/clients/ClientList'
import ClientForm      from './pages/clients/ClientForm'
import ClientDetail    from './pages/clients/ClientDetail'
import BillingSetup    from './pages/admin/billing/BillingSetup'
import ClientBilling   from './pages/admin/billing/ClientBilling'
import Receipts        from './pages/admin/billing/Receipts'
import AdminUsers      from './pages/admin/users/AdminUsers'
import AdminSettings   from './pages/admin/settings/AdminSettings'

import SchoolDashboard from './pages/dashboard/Dashboard'
import GenderList      from './pages/mastersetup/GenderList'
import BloodGroupList  from './pages/mastersetup/BloodGroupList'
import SalutionList    from './pages/mastersetup/SalutionList'

const AdminRoute = ({ children }) => {
  const { user } = useAuthStore()
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to="/login" />
  if (user?.role !== 'SuperAdmin') return <Navigate to="/school" />
  return children
}

const SchoolRoute = ({ children }) => {
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to="/login" />
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route path="/login"           element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password"  element={<ResetPassword />} />
        <Route path="/change-password" element={<ChangePassword />} />

        {/* Admin */}
        <Route path="/" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index                   element={<Dashboard />} />
          <Route path="clients"          element={<ClientList />} />
          <Route path="clients/add"      element={<ClientForm />} />
          <Route path="clients/:id"      element={<ClientDetail />} />
          <Route path="billing/setup"    element={<BillingSetup />} />
          <Route path="billing/clients"  element={<ClientBilling />} />
          <Route path="billing/receipts" element={<Receipts />} />
          <Route path="users"            element={<AdminUsers />} />
          <Route path="settings"         element={<AdminSettings />} />
        </Route>

        {/* School */}
        <Route path="/school" element={<SchoolRoute><SchoolLayout /></SchoolRoute>}>
          <Route index                    element={<SchoolDashboard />} />
          <Route path="master/gender"     element={<GenderList />} />
          <Route path="master/bloodgroup" element={<BloodGroupList />} />
          <Route path="master/salution"   element={<SalutionList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}