import React from 'react';
import './Services.css';

const Services = () => {
  return (
    <div className="services-container">
      <section className="services-hero">
        <h1>Our Services</h1>
        <p className="services-subtitle">Comprehensive Interior Design Solutions</p>
      </section>

      <section className="services-list">
        <div className="service-grid">
          <div className="service-card">
            <img 
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=250&fit=crop" 
              alt="Residential Design" 
            />
            <h3>Residential Design</h3>
            <p>Transform your home into a beautiful, functional space that reflects your personality and lifestyle. From cozy apartments to luxury homes, we create designs that enhance your daily living experience.</p>
            <ul>
              <li>Living room design</li>
              <li>Kitchen renovation</li>
              <li>Bedroom makeovers</li>
              <li>Bathroom upgrades</li>
              <li>Home office setup</li>
            </ul>
          </div>

          <div className="service-card">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop" 
              alt="Commercial Design" 
            />
            <h3>Commercial Design</h3>
            <p>Create inspiring workspaces that enhance productivity and leave lasting impressions on clients. We design offices, retail spaces, restaurants, and more.</p>
            <ul>
              <li>Office design</li>
              <li>Retail space design</li>
              <li>Restaurant design</li>
              <li>Hotel lobby design</li>
              <li>Healthcare facilities</li>
            </ul>
          </div>

          <div className="service-card">
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=250&fit=crop" 
              alt="Space Planning" 
            />
            <h3>Space Planning</h3>
            <p>Maximize your space potential with intelligent layout solutions and optimal furniture placement. We help you make the most of every square foot.</p>
            <ul>
              <li>Room layout optimization</li>
              <li>Furniture arrangement</li>
              <li>Storage solutions</li>
              <li>Traffic flow planning</li>
              <li>Accessibility design</li>
            </ul>
          </div>

          <div className="service-card">
            <img 
              src="https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=250&fit=crop" 
              alt="Color Consultation" 
            />
            <h3>Color Consultation</h3>
            <p>Choose the perfect color palette that reflects your style and enhances your space. We help you create harmonious color schemes that transform your environment.</p>
            <ul>
              <li>Color scheme development</li>
              <li>Paint color selection</li>
              <li>Material coordination</li>
              <li>Lighting design</li>
              <li>Texture selection</li>
            </ul>
          </div>

          <div className="service-card">
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=250&fit=crop" 
              alt="Furniture Selection" 
            />
            <h3>Furniture Selection</h3>
            <p>Find the perfect furniture pieces that complement your design and fit your budget. We source and select furniture that enhances your space.</p>
            <ul>
              <li>Furniture sourcing</li>
              <li>Custom furniture design</li>
              <li>Artwork selection</li>
              <li>Accessories coordination</li>
              <li>Window treatments</li>
            </ul>
          </div>

          <div className="service-card">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop" 
              alt="Project Management" 
            />
            <h3>Project Management</h3>
            <p>From concept to completion, we manage every aspect of your project to ensure it stays on time and within budget.</p>
            <ul>
              <li>Budget management</li>
              <li>Timeline coordination</li>
              <li>Contractor management</li>
              <li>Quality control</li>
              <li>Final walkthrough</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Contact us today to discuss your project and receive a personalized quote.</p>
        <a href="/contact" className="btn btn-primary">Request Consultation</a>
      </section>
    </div>
  );
};

export default Services;
