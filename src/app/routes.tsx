/* =====================================================
   LabCine.UFSC — Router Config (React Router v7)
   ===================================================== */
import { createBrowserRouter, Navigate } from 'react-router';
import MensajePage             from './public/MensajePage';
import AdminDashboard          from './AdminDashboard';
import { LandingPageView }      from './components/admin/views/LandingPageView';
import { UserDashboardPrestamoView } from './components/admin/views/UserDashboardPrestamoView';

export const router = createBrowserRouter([
  /* ── Landing Page ─────────────────────────────── */
  {
    path: '/',
    Component: LandingPageView,
  },

  /* ── Dashboard de Usuario ─────────────────────── */
  {
    path: '/user',
    Component: UserDashboardPrestamoView,
  },

  /* ── Admin ─────────────────────────────────── */
  {
    path: '/admin',
    Component: AdminDashboard,
  },

  /* ── Etiqueta Emotiva — pública ─────────────── */
  {
    path: '/m/:token',
    Component: MensajePage,
  },
]);