import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';

// Import Komponen Keamanan
import ProtectedRoute from './components/ProtectedRoute';
import Unauthorized from './pages/Unauthorized';

// Import Layouts
import Navbar from './layout/navbar';
import Footer from './layout/footer';
import AdminLayout from './layout/AdminLayout';
import AccountantLayout from './layout/AccountantLayout';
import HousekeepingLayout from './layout/HousekeepingLayout';
import OwnerLayout from './layout/OwnerLayout';
import DevCreateUser from './pages/admin/DevCreateUser';
import AvailableRooms from './pages/tamu-hotel/AvailableRooms';
import GuestHistory from './pages/tamu-hotel/GuestHistory';
import CheckoutSuccess from './pages/tamu-hotel/CheckoutSuccess';
import CheckInOut from './pages/admin/CheckInOut';

// Lazy Load Pages (Publik & Tamu)
const Home = lazy(() => import('./pages/tamu-hotel/home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Rooms = lazy(() => import('./pages/tamu-hotel/Rooms'));
const RoomDetail = lazy(() => import('./pages/tamu-hotel/RoomDetail'));
const Checkout = lazy(() => import('./pages/tamu-hotel/Checkout'));
const Terms = lazy(() => import('./pages/tamu-hotel/Terms'));
const Facilities = lazy(() => import('./pages/tamu-hotel/Facilities'));
const Meeting = lazy(() => import('./pages/tamu-hotel/Meeting'));
const Promotion = lazy(() => import('./pages/tamu-hotel/Promotion'));

// Lazy Load Profil
const GuestProfile = lazy(() => import('./pages/tamu-hotel/GuestProfile'));

// Lazy Load Pages (Admin)
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ReservationManagement = lazy(() => import('./pages/admin/ReservationManagement'));
const RoomManagement = lazy(() => import('./pages/admin/RoomManagement'));
const GuestManagement = lazy(() => import('./pages/admin/GuestManagement'));

// Lazy Load Pages (Accountant)
const AccountingDashboard = lazy(() => import('./pages/accountant/AccountingDashboard'));
const BukuKas = lazy(() => import('./pages/accountant/BukuKas'));
const ManajemenRefund = lazy(() => import('./pages/accountant/ManajemenRefund'));

// Lazy Load Pages (Housekeeping)
const HousekeepingDashboard = lazy(() => import('./pages/Housekeeping/HousekeepingDashboard'));

// Lazy Load Pages (Owner)
const OwnerDashboard = lazy(() => import('./pages/owner/OwnerDashboard'));
const PengaturanHarga = lazy(() => import('./pages/owner/PengaturanHarga'));
const LaporanHotel = lazy(() => import('./pages/owner/LaporanHotel'));

const PageLoader = () => (
  <div className="flex justify-center items-center min-h-[calc(100vh-90px)] bg-[#F8F5F0]">
    <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#c9a255] border-t-transparent"></div>
  </div>
);

const MainLayout = () => {
  const location = useLocation();
  const hideFooter = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5F0]">
      <Navbar />
      <main className="flex-grow pt-[80px]">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/dev-user" element={<DevCreateUser />} />
        
        {/* =========================================
            1. RUTE PUBLIK (Bisa diakses tanpa login)
            ========================================= */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/search-rooms" element={<AvailableRooms />} />
          <Route path="/rooms/:id" element={<RoomDetail />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/meeting" element={<Meeting />} />
          <Route path="/promotion" element={<Promotion />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          
          {/* =========================================
              2. RUTE TAMU (Harus Login sebagai Guest)
              ========================================= */}
          <Route element={<ProtectedRoute allowedRoles={['guest']} />}>
            <Route path="/checkout/:id" element={<Checkout />} /> 
            <Route path="/history" element={<GuestHistory />} />
            <Route path="/guest/profile" element={<GuestProfile />} />
            <Route path="/guest/reservations" element={<History />} /> {/* Arahkan ke history */}
            <Route path="/success" element={<CheckoutSuccess />} />
          </Route>
        </Route>

        {/* =========================================
            3. RUTE ADMIN (Harus Login sebagai Admin/Owner)
            ========================================= */}
        <Route element={<ProtectedRoute allowedRoles={['admin', 'owner']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<Suspense fallback={<PageLoader />}><AdminDashboard /></Suspense>} />
            <Route path="/admin/reservasi" element={<Suspense fallback={<PageLoader />}><ReservationManagement /></Suspense>} />
            <Route path="/admin/kamar" element={<Suspense fallback={<PageLoader />}><RoomManagement /></Suspense>} />
            <Route path="/admin/tamu" element={<Suspense fallback={<PageLoader />}><GuestManagement /></Suspense>} />
            <Route path="/admin/frontdesk" element={<CheckInOut />} />
          </Route>
        </Route>

        {/* =========================================
            4. RUTE ACCOUNTING (Harus Login sbg Accounting/Owner)
            ========================================= */}
        <Route element={<ProtectedRoute allowedRoles={['accounting', 'owner']} />}>
          <Route element={<AccountantLayout />}>
            <Route path="/accountant" element={<Suspense fallback={<PageLoader />}><AccountingDashboard /></Suspense>} />
            <Route path="/accountant/pembukuan" element={<Suspense fallback={<PageLoader />}><BukuKas /></Suspense>} />
            <Route path="/accountant/refund" element={<Suspense fallback={<PageLoader />}><ManajemenRefund /></Suspense>} />
          </Route>
        </Route>

        {/* =========================================
            5. RUTE HOUSEKEEPING (Harus Login)
            ========================================= */}
        <Route element={<ProtectedRoute allowedRoles={['housekeeping', 'admin', 'owner']} />}>
          <Route element={<HousekeepingLayout />}>
            <Route path="/housekeeping" element={<Suspense fallback={<PageLoader />}><HousekeepingDashboard /></Suspense>} />
          </Route>
        </Route>

        {/* =========================================
            6. RUTE OWNER (Harus Login sbg Owner)
            ========================================= */}
        <Route element={<ProtectedRoute allowedRoles={['owner']} />}>
          <Route element={<OwnerLayout />}>
            <Route path="/owner" element={<Suspense fallback={<PageLoader />}><OwnerDashboard /></Suspense>} />
            <Route path="/owner/harga" element={<Suspense fallback={<PageLoader />}><PengaturanHarga /></Suspense>} />
            <Route path="/owner/laporan" element={<Suspense fallback={<PageLoader />}><LaporanHotel /></Suspense>} />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;