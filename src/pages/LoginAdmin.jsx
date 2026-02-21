import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import the navigation hook
import { adminProfile } from '../data/mockData';
import '../styles/Login.css';

const LoginAdmin = () => {
    const navigate = useNavigate(); // Initialize the navigate function

    const handleLogin = (e) => {
        e.preventDefault();
        // Redirecting directly to the dashboard as requested
        navigate('/dashboard'); 
    };

    return (
        <main className="login-page">
            <section className="login-brand">
                <div className="logo-circle">
                    <div className="logo-placeholder">USTP</div>
                </div>
            </section>

            <section className="login-form-container">
                <form className="login-box" onSubmit={handleLogin}>
                    <h1>Welcome Back Admin!</h1>
                    <div className="input-group">
                        <label>Email</label>
                        <input type="email" placeholder={adminProfile.email} />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" placeholder="Enter password" />
                    </div>
                    {/* Clicking this button now triggers handleLogin */}
                    <button type="submit" className="login-btn">Login</button>
                    
                    <footer className="login-footer">
                        <p>Don't have an account? <strong>Sign up</strong></p>
                        <a href="#">Log in as student?</a>
                    </footer>
                </form>
            </section>
        </main>
    );
};

export default LoginAdmin;