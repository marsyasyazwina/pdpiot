import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, LogOut, ChevronRight, Home } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip } from 'recharts';
import './Manager.css';
import logo from "../../assets/logopdp.png";



const data = [
  { day: "Mon", kwh: 90 }, { day: "", kwh: 130 }, { day: "", kwh: 95 }, { day: "", kwh: 85 },
  { day: "Tue", kwh: 155 }, { day: "", kwh: 110 }, { day: "", kwh: 150 }, { day: "", kwh: 100 },
  { day: "Wed", kwh: 175 }, { day: "", kwh: 115 }, { day: "", kwh: 110 }, { day: "", kwh: 165 },
  { day: "Thu", kwh: 190 }, { day: "", kwh: 125 }, { day: "", kwh: 120 }, { day: "Fri", kwh: 195 },
  { day: "", kwh: 130 }, { day: "", kwh: 185 }, { day: "", kwh: 210 }, { day: "Sat", kwh: 215 },
  { day: "", kwh: 145 }, { day: "", kwh: 235 }, { day: "", kwh: 155 }, { day: "", kwh: 140 },
];

export default function ManagerDashboard() {
  const navigate = useNavigate();

  return (
    <div className="manager-container">
      <header className="header-main">
        <button className="icon-btn-square" onClick={() => navigate('/login')}>
          <LogOut size={24} color="#000000" strokeWidth={2.5} />
        </button>
        
        <div className="header-right">
          <button className="icon-btn-square">
            <Bell size={24} color="#000000" strokeWidth={2.5} />
          </button>
          <img src={logo} alt="Logo" className="logo-image" />
        </div>
      </header>

     
      <div className="kwh-card-main">
        <p>Total KWH bulan ini</p>
        <h2>1.250 KWH</h2>
      </div>

      <div className="graph-card-white">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{fontSize: 12, fill: '#999'}} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{fontSize: 12, fill: '#999'}} 
              domain={[0, 250]} 
            />
            <Tooltip cursor={{fill: '#fdf2f2'}} /> 
            <Bar 
              dataKey="kwh" 
              fill="#a60d0d" 
              radius={[2, 2, 0, 0]} 
              barSize={4} 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

     
      <button className="btn-detail-long" onClick={() => navigate('/manager-detail')}>
        Lihat detail log bulan ini <ChevronRight size={24} />
      </button>


      <nav className="bottom-navbar">
        <div className="nav-item active">
          <Home size={28} color="#a60d0d" />
        </div>
      </nav>
    </div>
  );
}