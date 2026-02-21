import React, { useState } from 'react';
import { adminProfile, systemMetrics, zoneData, studentLogs } from '../data/mockData';
import '../styles/Dashboard.css';

const DashboardAdmin = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('Dashboard');

    // Dynamic Search Interactivity
    const filteredLogs = studentLogs.filter(log => 
        log.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="dashboard-container">
            {/* Left Sidebar - Spans full height */}
            <aside className="sidebar">
                <div className="admin-profile">
                    <div className="avatar-notif">
                        <div className="status-dot"></div>
                    </div>
                    <h3>{adminProfile.name}</h3>
                    <p>{adminProfile.email}</p>
                </div>
                <nav className="nav-menu">
                    <div className={`nav-link ${activeTab === 'Dashboard' ? 'active' : ''}`} 
                         onClick={() => setActiveTab('Dashboard')}>Dashboard</div>
                    <div className={`nav-link ${activeTab === 'Student' ? 'active' : ''}`} 
                         onClick={() => setActiveTab('Student')}>Student record</div>
                </nav>
                <button className="logout-action">Logout</button>
            </aside>

            {/* Main Content - Rounded White Card */}
            <main className="main-panel">
                <header className="panel-header">
                    <img src="/ustp-logo.png" alt="Logo" className="ustp-logo" />
                    <h1>Dashboard- Study-Flow</h1>
                    <p>USTP Main Library — Study Hub Area</p>
                </header>

                <div className="gauge-section">
                    <p className="status-label">Current Occupancy •••</p>
                    <div className="occupancy-gauge">
                        <span className="gauge-text">{systemMetrics.currentOccupancy}/{systemMetrics.totalCapacity}</span>
                    </div>
                </div>

                <section className="logs-section">
                    <div className="logs-head">
                        <h3>Live Student Shesh</h3>
                        <input 
                            type="text" 
                            placeholder="Search student..." 
                            className="search-bar"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    {/* Log items rendered from filteredLogs */}
                </section>
            </main>

            {/* Right Status Panel */}
            <aside className="status-panel">
                <h3>Zone Capacity Breakdown</h3>
                <div className="zone-breakdown">
                    {zoneData.map(zone => (
                        <div key={zone.id} className="zone-item">
                            <span>{zone.name}</span>
                            <span style={{color: zone.color, fontWeight: 'bold'}}>{zone.status}</span>
                        </div>
                    ))}
                </div>

                <div className="environment-box">
                    <h3>Environment</h3>
                    <div className="env-widget navy">
                        <span>Temperature<br/><strong>Warm</strong></span>
                        <strong>{systemMetrics.temp}°C</strong>
                    </div>
                    <div className="env-widget black">
                        <span>Noise Level<br/><strong>High</strong></span>
                        <strong>{systemMetrics.noise} dB</strong>
                    </div>
                </div>
            </aside>
        </div>
    );
};

export default DashboardAdmin;