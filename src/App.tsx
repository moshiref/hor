import { Routes, Route } from 'react-router-dom'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import Activities from './components/Activities'
import Schedule from './components/Schedule'
import WhyUs from './components/WhyUs'
import Location from './components/Location'
import Contact from './components/Contact'
import MobileCTA from './components/MobileCTA'
import SiteShell from '@/components/layout/SiteShell'
import { ScrollManager } from '@/components/layout/ScrollManager'
import { useCmsHydration } from '@/hooks/useCmsHydration'
import RegistrationPage from '@/pages/RegistrationPage'
import StaffRegistrationPage from '@/pages/StaffRegistrationPage'
import { ROUTES } from '@/lib/links'

import { lazy, Suspense } from 'react'
import AdminLayout from '@/admin/AdminLayout'
import ProtectedRoute from '@/admin/ProtectedRoute'
import Login from '@/admin/pages/Login'
import { getSections } from '@/lib/siteStore'

const Dashboard = lazy(() => import('@/admin/pages/Dashboard'))
const Students = lazy(() => import('@/admin/pages/Students'))
const Staff = lazy(() => import('@/admin/pages/Staff'))
const Applications = lazy(() => import('@/admin/pages/Applications'))
const Reports = lazy(() => import('@/admin/pages/Reports'))
const Settings = lazy(() => import('@/admin/pages/Settings'))
const MediaLibrary = lazy(() => import('@/admin/pages/MediaLibrary'))

// Home page sections. The two registration forms now have their own pages
// (/registration, /staff-registration), so they are no longer rendered here.
const HOME_SECTIONS: Record<string, React.ReactNode> = {
  hero: <Hero key="hero" />,
  about: <About key="about" />,
  programs: <Programs key="programs" />,
  activities: <Activities key="activities" />,
  schedule: <Schedule key="schedule" />,
  whyUs: <WhyUs key="whyUs" />,
  location: <Location key="location" />,
  contact: <Contact key="contact" />,
}

function PublicSite() {
  useCmsHydration()
  const sections = getSections()
    .filter((s) => s.isVisible)
    .sort((a, b) => a.order - b.order)
    .map((s) => HOME_SECTIONS[s.key])
    .filter(Boolean)

  return <SiteShell extra={<MobileCTA />}>{sections}</SiteShell>
}

function Registration() {
  useCmsHydration()
  return <RegistrationPage />
}

function StaffApplication() {
  useCmsHydration()
  return <StaffRegistrationPage />
}

export default function App() {
  return (
    <>
    <ScrollManager />
    <Routes>
      <Route path="/" element={<PublicSite />} />
      <Route path={ROUTES.registration} element={<Registration />} />
      <Route path={ROUTES.staffRegistration} element={<StaffApplication />} />
      <Route path="/admin/login" element={<Login />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route
          index
          element={
            <Suspense fallback={<div className="p-8 text-center text-ink-400">جارٍ التحميل...</div>}>
              <Dashboard />
            </Suspense>
          }
        />
        <Route
          path="students"
          element={
            <Suspense fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}>
              <Students />
            </Suspense>
          }
        />
        <Route
          path="staff"
          element={
            <Suspense fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}>
              <Staff />
            </Suspense>
          }
        />
        <Route
          path="applications"
          element={
            <Suspense fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}>
              <Applications />
            </Suspense>
          }
        />
        <Route
          path="reports"
          element={
            <Suspense fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}>
              <Reports />
            </Suspense>
          }
        />
        <Route
          path="settings"
          element={
            <Suspense fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}>
              <Settings />
            </Suspense>
          }
        />
        <Route
          path="media"
          element={
            <Suspense fallback={<div className="p-8 text-center">جارٍ التحميل...</div>}>
              <MediaLibrary />
            </Suspense>
          }
        />
      </Route>
      <Route path="*" element={<PublicSite />} />
    </Routes>
    </>
  )
}
