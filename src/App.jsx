import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginAdmin from './pages/LoginAdmin';
import DashboardAdmin from './pages/DashboardAdmin';

function App() {
  return (
    <Router>
      <Routes>
        {/* Setting the Login page as the default entry point */}
        <Route path="/" element={<LoginAdmin />} />
        <Route path="/dashboard" element={<DashboardAdmin />} />
      </Routes>
    </Router>
  );
}

export default App;