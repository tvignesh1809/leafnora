import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const portfolioItems = [
    {
      id: 1,
      title: "Modern Living Room",
      category: "Residential",
      description: "Complete transformation of a traditional living room into a modern, minimalist space with neutral tones and clean lines.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Contemporary Kitchen",
      category: "Residential",
      description: "Sleek kitchen renovation featuring quartz countertops, custom cabinetry, and state-of-the-art appliances.",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Corporate Office",
      category: "Commercial",
      description: "Open-concept office design for a tech startup, featuring collaborative workspaces and modern amenities.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Luxury Bedroom Suite",
      category: "Residential",
      description: "Elegant master bedroom design with custom furniture, luxurious textiles, and sophisticated lighting.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=300&fit=crop"
    },
    {
      id: 5,
      title: "Restaurant Interior",
      category: "Commercial",
      description: "Warm and inviting restaurant design featuring natural materials, ambient lighting, and comfortable seating.",
      image: "https://images.unsplash.com/photo-1514933651103-005eec06c04f?w=500&h=300&fit=crop"
    },
    {
      id: 6,
      title: "Minimalist Bathroom",
      category: "Residential",
      description: "Clean and serene bathroom design with floating vanities, frameless glass, and natural stone elements.",
      image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&h=300&fit=crop"
    }
  ];

  return (
    <div className="portfolio-container">
      <section className="portfolio-hero">
        <h1>Our Portfolio</h1>
        <p className="portfolio-subtitle">Showcasing Our Best Work</p>
      </section>

      <section className="portfolio-filters">
        <button className="filter-btn active">All Projects</button>
        <button className="filter-btn">Residential</button>
        <button className="filter-btn">Commercial</button>
      </section>

      <section className="portfolio-grid">
        {portfolioItems.map((item) => (
          <div key={item.id} className="portfolio-item">
            <div className="portfolio-image">
              <img src={item.image} alt={item.title} />
              <div className="portfolio-overlay">
                <h3>{item.title}</h3>
                <span className="category">{item.category}</span>
              </div>
            </div>
            <div className="portfolio-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href="/contact" className="btn btn-secondary">Get Similar Design</a>
            </div>
          </div>
        ))}
      </section>

      <section className="cta-section">
        <h2>Ready to Start Your Project?</h2>
        <p>Let's create something beautiful together. Contact us for a consultation.</p>
        <a href="/contact" className="btn btn-primary">Request Consultation</a>
      </section>
    </div>
  );
};

export default Portfolio;
