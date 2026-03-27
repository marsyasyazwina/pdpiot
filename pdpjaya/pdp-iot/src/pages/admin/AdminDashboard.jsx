import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';
import logo from "../../assets/logopdp.png";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');
  
 
  const [formData, setFormData] = useState({ username: '', password: '', role: '' });

  const [users, setUsers] = useState([
    { id: 1, name: 'Budi Admansyah', role: 'Admin' },
    { id: 2, name: 'Budi Admansyah', role: 'Admin' },
    { id: 3, name: 'Budi Admansyah', role: 'Admin' }
  ]);


  const [status, setStatus] = useState({ show: false, type: 'success', message: '' });

  const triggerStatus = (type, msg) => {
    setStatus({ show: true, type, message: msg });
    setTimeout(() => setStatus(prev => ({ ...prev, show: false })), 2000);
  };

  const openModal = (type) => {
    setModalType(type);
    setFormData({ username: '', password: '', role: '' }); 
    setShowModal(true);
  };

 
  const handleSave = () => {
 
    if (formData.username && formData.password && formData.role) {
      if (modalType === 'add') {
        const newUser = {
          id: Date.now(),
          name: formData.username,
          role: formData.role === 'adm' ? 'Admin' : formData.role
        };
        setUsers([...users, newUser]);
        triggerStatus('success', 'Data berhasil ditambahkan');
      } else {
        triggerStatus('success', 'Data berhasil diperbarui');
      }

    
      setTimeout(() => setShowModal(false), 1500);
    } else {
     
      triggerStatus('error', 'Data yang di input tidak sesuai format');
    }
  };

  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
    triggerStatus('success', 'Data berhasil dihapus');
  };

  return (
    <div className="admin-container">
    
      {status.show && (
        <div className="status-overlay">
          <div className={`status-badge ${status.type} shadow`}>
            <div className="badge-icon">
              {status.type === 'success' ? (
                
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><polyline points="20 6 9 17 4 12"></polyline></svg>
              ) : (
               
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              )}
            </div>
            <div className="badge-text">
              <p className="badge-title">{status.type === 'success' ? 'Success' : 'Error'}</p>
              <p className="badge-desc">{status.message}</p>
            </div>
          </div>
        </div>
      )}

    
      <header className="header">
        <button className="icon-btn shadow">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
        </button>
        <div className="header-right">
          <button className="icon-btn shadow"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg></button>
         <img src={logo} alt="Logo" className="logo-image" />
        </div>
      </header>

     
      <div className="search-section shadow">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        <input type="text" placeholder="Cari Aktivitas...." />
      </div>

      <div className="class-grid">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="class-card shadow">
            <div className="class-content">
              <span className="class-title">Kelas 02-001</span>
              <div className="class-occupancy">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#901313"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                <span>0 orang</span>
              </div>
            </div>
            <button className="cam-btn" onClick={() => navigate('/admindetail')}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#901313" strokeWidth="2"><path d="M23 7l-7 5 7 5V7z"></path><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>
            </button>
          </div>
        ))}
      </div>

    
      <div className="mgmt-container shadow">
        <div className="mgmt-header">
          <h3 className="mgmt-label">Manajemen User</h3>
          <button className="add-user-btn" onClick={() => openModal('add')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>Add user</span>
          </button>
        </div>

        <div className="user-list">
          {users.map((user) => (
            <div key={user.id} className="user-card shadow-row">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{user.role}</span>
              <div className="action-group">
                <button className="btn-action edit" onClick={() => openModal('edit')}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                </button>
                <button className="btn-action delete" onClick={() => deleteUser(user.id)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

     
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content shadow">
            <h2 className="modal-title">{modalType === 'add' ? 'Add new user' : 'Edit user'}</h2>
            <div className="input-group">
              <div className="input-with-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#901313" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                <input 
                  type="text" 
                  placeholder="Username" 
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                />
              </div>
              <div className="input-with-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#901313" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                <input 
                  type="password" 
                  placeholder="Password" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
              <div className="input-with-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#901313" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                <input 
                  type="text" 
                  placeholder="Role (adm, man, sec)" 
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                />
              </div>
            </div>
            
            <button className="btn-modal-submit" onClick={handleSave}>
              {modalType === 'add' ? 'Add user' : 'Save changes'}
            </button>
            <button className="btn-close-modal" onClick={() => setShowModal(false)}>Batal</button>
          </div>
        </div>
      )}

      <nav className="bottom-nav shadow">
        <button className="nav-btn active"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></button>
        <button className="nav-btn" onClick={() => navigate('/admindetail')}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg></button>
      </nav>
    </div>
  );
};

export default AdminDashboard;