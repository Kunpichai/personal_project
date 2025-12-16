import React from 'react'
import { RestaurantsPage } from '../pages/RestaurantsPage'
import { RestaurantDetailPage } from '../pages/RestaurantDetailPage'
import { AboutPage } from '../pages/AboutPage'
import { ContactPage } from '../pages/ContactPage'
import MyBookingPage from '../pages/UserBookingPage'
import { createBrowserRouter, Outlet, Route, RouterProvider, Routes } from 'react-router-dom'
import AdminPage from '../pages/AdminPage'
import ProtectedRoute from './ProtectedRoute'
import useUserStore from '../stores/userStore'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header /> {/* ตอนนี้ Header จะใช้ useLocation() ได้แล้วเพราะอยู่ใต้ RouterProvider */}
      <main>
        <Outlet /> {/* ตรงนี้คือจุดที่เนื้อหาหน้าต่างๆ (เช่น RestaurantsPage) จะมาแสดง */}
      </main>
      <Footer />
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, // ครอบทุกหน้าด้วย Layout
    children: [
      // --- หน้าที่ใครๆ ก็เข้าได้ ---
      { path: "/", element: <RestaurantsPage /> },
      { path: "restaurant", element: <RestaurantsPage /> },
      { path: "restaurant/:id", element: <RestaurantDetailPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },

      // --- หน้าที่ต้อง Login (USER/ADMIN) ---
      {
        element: <ProtectedRoute allowedRoles={['USER', 'ADMIN']} redirectPath="/" />,
        children: [
          { path: "booking/history", element: <MyBookingPage /> },

        ],
      },

      // --- หน้าสำหรับ ADMIN เท่านั้น ---
      {
        element: <ProtectedRoute allowedRoles={['ADMIN']} redirectPath="/" />,
        children: [
          { path: "admin", element: <AdminPage /> },
        ],
      },
    ],
  },
]);

function AppRouter() {
  return <RouterProvider router={router} />;
}

export default AppRouter