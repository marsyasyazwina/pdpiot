import React, { useState } from 'react';
import { ArrowLeft, Monitor, User, Thermometer, Box, Wind, Sun, Home, LogOut, Bell } from 'lucide-react';
import './SecurityDetail.css';
import logo from "../../assets/logopdp.png";

const SecurityDetail = () => {
  const [acOn, setAcOn] = useState(false);
  const [lampOn, setLampOn] = useState(true);

  return (
    <div className="app-container">
<div className="top-nav-icons">
  <button className="icon-box shadow logout-btn" onClick={() => console.log('Logout clicked')}>
    <LogOut size={20} />
  </button>
  
  <div className="right-group">
    <button className="icon-box shadow"><Bell size={20} /></button>
    <img src={logo} alt="Logo" className="logo-image" />
  </div>
</div>

  
      <div className="detail-card shadow">
        <div className="title-bar">
          <div className="back-link" onClick={() => window.history.back()}>
  <ArrowLeft size={20} strokeWidth={2.5} /> 
  <span>Kembali</span>
</div>
          <h2 className="title-text">Detail kelas 02-003</h2>
          <Monitor size={20} className="monitor-icon" />
        </div>

        <div className="card-content">
          <div className="dark-red-box">
            <h3>Status sensor</h3>
            <div className="info-row">
              <User size={18} />
              <span>Orang terdeteksi : 0 orang</span>
            </div>
            <div className="info-row">
              <Thermometer size={18} />
              <span>Suhu ruangan : 36 derajat</span>
            </div>
            <div className="info-row">
              <Box size={18} />
              <span>Alat terdeteksi : Ac, lampu</span>
            </div>
          </div>

          <div className="dark-red-box">
            <h3>Kontrol perangkat</h3>
            <div className="control-row">
              <div className="label-with-icon">
                <Wind size={20} />
                <span>AC unit 1</span>
              </div>
              <div className={`custom-toggle ${acOn ? 'on' : 'off'}`} onClick={() => setAcOn(!acOn)}>
                <div className="toggle-thumb"></div>
                <span className="toggle-text">{acOn ? 'On' : 'Off'}</span>
              </div>
            </div>

            <div className="control-row">
              <div className="label-with-icon">
                <Sun size={20} />
                <span>Lampu kelas</span>
              </div>
              <div className={`custom-toggle ${lampOn ? 'on' : 'off'}`} onClick={() => setLampOn(!lampOn)}>
                <div className="toggle-thumb"></div>
                <span className="toggle-text">{lampOn ? 'On' : 'Off'}</span>
              </div>
            </div>

            <div className="log-text">
              <strong>Log terakhir :</strong> Pak ahmad mematikan AC pukul 16:00
            </div>
          </div>
        </div>
      </div>

      <nav className="bottom-bar shadow">
        <div className="nav-btn"><Home size={28} /></div>
        <div className="nav-btn active"><Monitor size={28} /></div>
      </nav>
    </div>
  );
};

export default SecurityDetail;