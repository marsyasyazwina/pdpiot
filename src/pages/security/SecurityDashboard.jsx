import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import navigasi
import { Search, Bell, LogOut, User, Video, Home, Monitor } from 'lucide-react';
import './SecurityDashboard.css';
import logo from "../../assets/logopdp.png";

const SecurityDashboard = () => {
  const navigate = useNavigate(); // Inisialisasi navigasi

  // Data dummy untuk kartu kelas
  const classes = Array(12).fill({
    id: '02-001',
    count: 0
  });

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="header">
        <button className="icon-btn shadow logout-btn"><LogOut size={20} /></button>
        <div className="header-right">
          <button className="icon-btn shadow"><Bell size={20} /></button>
          <img src={logo} alt="Logo" className="logo-image" />
        </div>
      </header>

      {/* Search Bar */}
      <div className="search-container">
        <div className="search-wrapper shadow">
          <Search className="search-icon" size={20} />
          <input type="text" placeholder="Cari Aktivitas...." />
        </div>
      </div>

      {/* Grid Content */}
      <main className="grid-content">
        {classes.map((item, index) => (
          /* Klik pada kartu untuk ke detail */
          <div 
            key={index} 
            className="class-card shadow" 
            onClick={() => navigate('/securitydetail')}
            style={{ cursor: 'pointer' }}
          >
            <div className="card-info">
              <h3>Kelas {item.id}</h3>
              <div className="occupancy">
                <User size={16} className="user-icon" />
                <span>{item.count} orang</span>
              </div>
            </div>
            <Video size={24} className="video-icon" />
          </div>
        ))}
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav shadow">
        <button className="nav-item active"><Home size={28} /></button>
        {/* Ikon Monitor mengarah ke Security Detail */}
        <button className="nav-item" onClick={() => navigate('/security-detail')}>
          <Monitor size={28} />
        </button>
      </nav>
    </div>
  );
};

export default SecurityDashboard;