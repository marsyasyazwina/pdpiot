import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './ManagerDetail.css';
import logo from "../../assets/logopdp.png";

const ManagerDetail = () => {
  const navigate = useNavigate(); 
  const [activeTab, setActiveTab] = useState('harian');
  const [showMonths, setShowMonths] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('Maret, 2026');

  const months = [
    'Januari, 2026', 'Februari, 2026', 'Maret, 2026', 
    'April, 2026', 'Mei, 2026', 'Juni, 2026'
  ];

 
  const dataMap = {
    harian: {
      label: "Log penggunaan harian",
      list: [
        { date: 'Kamis, 29 Maret 2026', usage: '150 KwH' },
        { date: 'Rabu, 28 Maret 2026', usage: '142 KwH' },
        { date: 'Selasa, 27 Maret 2026', usage: '138 KwH' },
      ],
      bars: [40, 60, 45, 75, 50, 85, 55, 90, 60, 95, 70, 80]
    },
    mingguan: {
      label: "Log penggunaan mingguan",
      list: [
        { date: 'Minggu ke-4, Maret', usage: '980 KwH' },
        { date: 'Minggu ke-3, Maret', usage: '1.100 KwH' },
        { date: 'Minggu ke-2, Maret', usage: '950 KwH' },
      ],
      bars: [70, 90, 80, 100, 85, 95, 75]
    },
    bulanan: {
      label: "Log penggunaan bulanan",
      list: [
        { date: 'Maret 2026', usage: '1.250 KwH' },
        { date: 'Februari 2026', usage: '1.150 KwH' },
        { date: 'Januari 2026', usage: '1.300 KwH' },
      ],
      bars: [60, 80, 100, 90, 70, 85, 95, 110, 105, 120, 115, 130]
    }
  };

  const currentData = dataMap[activeTab];

  const handleMonthSelect = (month) => {
    setSelectedMonth(month);
    setShowMonths(false);
  };

  return (
    <div className="md-container">
      <header className="md-header">
        <button className="md-back-btn" onClick={() => navigate('/manager')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </button>
        <h1 className="md-title">Detail log bulanan</h1>
        <img src={logo} alt="Logo" className="logo-image" />
      </header>

      <main className="md-content">
        <section className="md-card-total">
          <h2 className="md-label">Total KWH bulan ini</h2>
          <div className="md-display-box">
            <span className="md-number">1.250</span>
            <span className="md-unit">kWh</span>
          </div>
          
          <div className="md-dropdown-wrapper">
            <div className="md-dropdown" onClick={() => setShowMonths(!showMonths)}>
              <span>{selectedMonth}</span>
              <span className={`md-arrow ${showMonths ? 'up' : ''}`}>▼</span>
            </div>
            
            {showMonths && (
              <ul className="md-month-menu anim-fade-in">
                {months.map((m) => (
                  <li 
                    key={m} 
                    className={selectedMonth === m ? 'selected' : ''}
                    onClick={() => handleMonthSelect(m)}
                  >
                    {m}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="md-card-chart">
          <h2 className="md-chart-label">Grafik penggunaan {activeTab}</h2>
          <div className="md-chart-placeholder">
            <div className="md-bars">
              {currentData.bars.map((h, i) => (
                <div key={i} className="md-bar active-bar" style={{ height: `${h}%` }}></div>
              ))}
            </div>
            <div className="md-days">
              {activeTab === 'harian' ? (
                <><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></>
              ) : activeTab === 'mingguan' ? (
                <><span>W1</span><span>W2</span><span>W3</span><span>W4</span></>
              ) : (
                <><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span></>
              )}
            </div>
          </div>
        </section>

        <nav className="md-tabs">
          {['harian', 'mingguan', 'bulanan'].map((tab) => (
            <button 
              key={tab}
              className={`md-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>

        <section className="md-log-container">
          <div className="md-log-header">{currentData.label}</div>
          <div className="md-log-list">
            {currentData.list.map((item, index) => (
              <div key={index} className="md-log-item anim-fade-in">
                <div className="md-log-info">
                  <svg className="md-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
                  <span>{item.date}</span>
                </div>
                <span className="md-log-usage">{item.usage}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className="md-bottom-nav">
        <div className="md-home-btn" onClick={() => navigate('/manager')} style={{cursor: 'pointer'}}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7f1d1d" strokeWidth="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </div>
      </nav>

     
      {showMonths && <div className="md-overlay" onClick={() => setShowMonths(false)} />}
    </div>
  );
};

export default ManagerDetail;