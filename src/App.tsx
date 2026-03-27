import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen";
import Login from "./pages/Login";
import Manager from "./pages/manager/Manager";
import ManagerDetail from "./pages/manager/ManagerDetail";
import SecurityDashboard from "./pages/security/SecurityDashboard";
import SecurityDetail from "./pages/security/SecurityDetail";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminDetail from "./pages/admin/AdminDetail";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Jalur Utama */}
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<Login />} />
        <Route path="/manager" element={<Manager />} />
        <Route path="/manager-detail" element={<ManagerDetail />} />
        <Route path="/security" element={<SecurityDashboard />} />
        <Route path="/securitydetail" element={<SecurityDetail />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admindetail" element={<AdminDetail />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;