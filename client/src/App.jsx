// src/App.jsx

import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import HomePage from './pages/HomePage';
import PatientProfilePage from './pages/PatientProfilePage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import { Mail, Phone, Home, FileText, Settings } from 'lucide-react';
import { Container, Nav } from 'react-bootstrap';

function App() {
  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}> 
      <Toaster position="top-right" toastOptions={{ duration: 4000 }}/>

      <header className="bg-white border-bottom">
        <Container className="py-4">
          <div className="d-flex align-items-center justify-content-between gap-3">
            <img src="/lgu-logo.jpg" alt="LGU Logo" className="d-none d-sm-block" style={{ height: '110px', width: '110px', objectFit: 'contain' }} onError={(e) => { e.target.style.display = 'none'; }} />
            <div className="text-center flex-grow-1">
              <h1 className="h2 fw-bold text-dark">City of Mati Balay Paanakan</h1>
              <p className="lead fs-5 text-primary fw-semibold">Patient Information System</p>
              <p className="text-muted small">Sitio Dita, Brgy. Dahican, City of Mati, Davao Oriental</p>
              <div className="d-flex justify-content-center align-items-center gap-3 text-muted small mt-2">
                  <div className="d-flex align-items-center gap-2"><Mail size={14} /><span>dahican.balaypaanakan@gmail.com</span></div>
                  <div className="d-flex align-items-center gap-2"><Phone size={14} /><span>0951-412-9835</span></div>
              </div>
            </div>
            <img src="/clinic-logo.jpg" alt="Clinic Logo" className="d-none d-sm-block" style={{ height: '110px', width: '110px', objectFit: 'contain' }} onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
        </Container>
      </header>

      <nav className="bg-white border-bottom shadow-sm sticky-top">
        <Container>
          <Nav variant="pills" className="py-2">
            <Nav.Item>
              <Nav.Link as={NavLink} to="/" end className="d-flex align-items-center gap-2"><Home size={16}/> Home</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={NavLink} to="/reports" className="d-flex align-items-center gap-2"><FileText size={16}/> Reports</Nav.Link>
            </Nav.Item>
            <Nav.Item className="ms-auto">
              <Nav.Link as={NavLink} to="/settings" className="d-flex align-items-center gap-2"><Settings size={16}/> Settings</Nav.Link>
            </Nav.Item>
          </Nav>
        </Container>
      </nav>

      <main>
        <Container className="py-5">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/patient/:id" element={<PatientProfilePage />} />
            </Routes>
        </Container>
      </main>
    </div>
  );
}

export default App;