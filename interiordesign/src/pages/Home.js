import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to InteriorDesign Co.</h1>
          <p className="hero-subtitle">Creating Beautiful Spaces That Reflect Your Style</p>
          <p className="hero-description">
            Transform your living and working spaces into stunning environments that inspire and delight. 
            Our expert team specializes in creating personalized interior designs that perfectly match your vision and lifestyle.
          </p>
          <div className="hero-buttons">
            <a href="/portfolio" className="btn btn-primary">View Our Work</a>
            <a href="/contact" className="btn btn-secondary">Get Free Consultation</a>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=400&fit=crop" 
            alt="Beautiful interior design" 
          />
        </div>
      </section>

      <section className="features-section">
        <h2>Our Services</h2>
        <div className="features-grid">
          <div className="feature-card">
            <img 
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=250&fit=crop" 
              alt="Residential Design" 
            />
            <h3>Residential Design</h3>
            <p>Transform your home into a beautiful, functional space that reflects your personality and lifestyle.</p>
          </div>
          <div className="feature-card">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop" 
              alt="Commercial Design" 
            />
            <h3>Commercial Design</h3>
            <p>Create inspiring workspaces that enhance productivity and leave lasting impressions on clients.</p>
          </div>
          <div className="feature-card">
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=250&fit=crop" 
              alt="Space Planning" 
            />
            <h3>Space Planning</h3>
            <p>Maximize your space potential with intelligent layout solutions and optimal furniture placement.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Transform Your Space?</h2>
        <p>Contact us today for a free consultation and let's bring your vision to life!</p>
        <a href="/contact" className="btn btn-primary">Contact Us</a>
      </section>
    </div>
  );
};

export default Home;
