import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import ChatBot from './components/ChatBot';

import Home from './pages/Home';
import Flavours from './pages/Flavours';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Order from './pages/Order';
import UserProfile from './pages/UserProfile';
import ContactUs from './pages/ContactUs';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProductionTracker from './pages/admin/ProductionTracker';

function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flavours" element={<Flavours />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/order" element={<ProtectedRoute><Order /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
        <Route path="/admin-dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/production-tracker" element={<ProtectedRoute><ProductionTracker /></ProtectedRoute>} />
      </Routes>
      <ChatBot />
    </BrowserRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;