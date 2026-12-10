import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { PublicLayout } from './components/layout/PublicLayout'
import { AuthProvider } from './features/admin/AuthContext'
import { ProtectedRoute } from './features/admin/ProtectedRoute'
import About from './pages/About'
import Contact from './pages/Contact'
import Experience from './pages/Experience'
import Home from './pages/Home'
import Lab from './pages/Lab'
import LabNote from './pages/LabNote'
import ProjectDetail from './pages/ProjectDetail'
import Projects from './pages/Projects'
import Resume from './pages/Resume'
import { NotFoundPage } from './pages/StubPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminExperience from './pages/admin/AdminExperience'
import AdminLayout from './pages/admin/AdminLayout'
import AdminLogin from './pages/admin/AdminLogin'
import AdminNotes from './pages/admin/AdminNotes'
import AdminPlaceholder from './pages/admin/AdminPlaceholder'
import AdminProfile from './pages/admin/AdminProfile'
import AdminProjects from './pages/admin/AdminProjects'

const router = createBrowserRouter([
  {
    path: '/change-data/login',
    element: <AdminLogin />,
  },
  {
    path: '/change-data',
    element: <ProtectedRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: 'profile', element: <AdminProfile /> },
          { path: 'experience', element: <AdminExperience /> },
          { path: 'projects', element: <AdminProjects /> },
          { path: 'lab', element: <AdminNotes /> },
          {
            path: 'contact',
            element: (
              <AdminPlaceholder
                title="Contact inbox"
                description="Read submissions, mark them as read, and review notification status."
              />
            ),
          },
          {
            path: 'settings',
            element: (
              <AdminPlaceholder
                title="Site settings"
                description="Control the site title, tagline, social image, and resume download URL."
              />
            ),
          },
          { path: '*', element: <Navigate to="/change-data" replace /> },
        ],
      },
    ],
  },
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'experience', element: <Experience /> },
      { path: 'projects', element: <Projects /> },
      { path: 'projects/:slug', element: <ProjectDetail /> },
      { path: 'lab', element: <Lab /> },
      { path: 'lab/:slug', element: <LabNote /> },
      { path: 'resume', element: <Resume /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}
