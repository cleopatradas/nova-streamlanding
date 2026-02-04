import React, { useState } from 'react';
import './App.css';

const LandingPage = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks for signing up with: ${email}`);
  };

  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">NovaStream</div>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#about">About</a></li>
          <button className="btn-nav">Get Started</button>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1>Design your future <span className="gradient-text">faster</span>.</h1>
        <p>The all-in-one platform to manage your workflow, collaborate with teams, and ship products in record time.</p>
        <form onSubmit={handleSubmit} className="hero-form">
          <input 
            type="email" 
            placeholder="Enter your email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <button type="submit" className="btn-primary">Join Waitlist</button>
        </form>
      </header>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="feature-card">
          <h3>⚡ Lightning Fast</h3>
          <p>Optimized for speed and high-performance delivery.</p>
        </div>
        <div className="feature-card">
          <h3>🛡️ Secure by Default</h3>
          <p>Enterprise-grade security for every single user.</p>
        </div>
        <div className="feature-card">
          <h3>📊 Real-time Data</h3>
          <p>Decisions backed by live analytics and insights.</p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;