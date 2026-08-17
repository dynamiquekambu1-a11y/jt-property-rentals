import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import FindAccommodation from './pages/FindAccommodation'
import PropertyDetails from './pages/PropertyDetails'
import ForStudents from './pages/ForStudents'
import ForLandlords from './pages/ForLandlords'
import ListProperty from './pages/ListProperty'
import Apply from './pages/Apply'
import About from './pages/About'
import Contact from './pages/Contact'
import LegalPage from './pages/LegalPage'

import AdminLogin from './pages/admin/AdminLogin'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProperties from './pages/admin/AdminProperties'
import AdminPropertyForm from './pages/admin/AdminPropertyForm'
import AdminApplications from './pages/admin/AdminApplications'
import AdminEnquiries from './pages/admin/AdminEnquiries'

export default function App() {
  return (
    <Routes>
      {/* Admin routes have their own layout (no public navbar/footer) */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="properties" element={<AdminProperties />} />
        <Route path="properties/new" element={<AdminPropertyForm />} />
        <Route path="properties/:id" element={<AdminPropertyForm />} />
        <Route path="applications" element={<AdminApplications />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
      </Route>

      {/* Public site */}
      <Route
        path="*"
        element={
          <PublicLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/find" element={<FindAccommodation />} />
              <Route path="/property/:id" element={<PropertyDetails />} />
              <Route path="/for-students" element={<ForStudents />} />
              <Route path="/for-landlords" element={<ForLandlords />} />
              <Route path="/list-property" element={<ListProperty />} />
              <Route path="/apply" element={<Apply />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<LegalPage />} />
              <Route path="/privacy" element={<LegalPage />} />
              <Route path="/rental-info" element={<LegalPage />} />
              <Route path="/disclaimer" element={<LegalPage />} />
              <Route path="/popia" element={<LegalPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PublicLayout>
        }
      />
    </Routes>
  )
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

function NotFound() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center text-slate-400">
      Page not found.
    </div>
  )
}
