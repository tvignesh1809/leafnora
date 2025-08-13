import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <section className="about-hero">
        <h1>About InteriorDesign Co.</h1>
        <p className="about-subtitle">Crafting Exceptional Spaces Since 2015</p>
      </section>

      <section className="about-story">
        <h2>Our Story</h2>
        <div className="story-content">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=400&fit=crop" 
            alt="Our design studio" 
            className="story-image"
          />
          <div className="story-text">
            <p>
              Founded in 2015, InteriorDesign Co. began with a simple mission: to create beautiful, 
              functional spaces that enhance people's lives. What started as a small passion project 
              has grown into a full-service interior design firm serving residential and commercial clients.
            </p>
            <p>
              Our team of experienced designers brings together creativity, technical expertise, and 
              a deep understanding of how spaces impact human behavior and well-being.
            </p>
          </div>
        </div>
      </section>

      <section className="about-values">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <img 
              src="https://images.unsplash.com/photo-1558655146-d09347e92766?w=300&h=200&fit=crop" 
              alt="Creativity" 
            />
            <h3>Creativity</h3>
            <p>We push boundaries and think outside the box to deliver unique, personalized designs.</p>
          </div>
          <div className="value-card">
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=300&h=200&fit=crop" 
              alt="Quality" 
            />
            <h3>Quality</h3>
            <p>Every detail matters. We maintain the highest standards in materials and craftsmanship.</p>
          </div>
          <div className="value-card">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop" 
              alt="Client Focus" 
            />
            <h3>Client Focus</h3>
            <p>Your vision is our priority. We listen carefully and deliver beyond expectations.</p>
          </div>
          <div className="value-card">
            <img 
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300&h=200&fit=crop" 
              alt="Sustainability" 
            />
            <h3>Sustainability</h3>
            <p>We incorporate eco-friendly materials and practices in all our projects.</p>
          </div>
        </div>
      </section>

      <section className="team-section">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img 
              src="https://images.unsplash.com/photo-1494790108755-2616b332-3x.jpg?w=200&h=200&fit=crop" 
              alt="Sarah Johnson" 
            />
            <h3>Sarah Johnson</h3>
            <p>Lead Designer & Founder</p>
            <p>15+ years of experience in luxury residential design</p>
          </div>
          <div className="team-member">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" 
              alt="Michael Chen" 
            />
            <h3>Michael Chen</h3>
            <p>Senior Designer</p>
            <p>Specializes in modern commercial spaces</p>
          </div>
          <div className="team-member">
            <img 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop" 
              alt="Emma Rodriguez" 
            />
            <h3>Emma Rodriguez</h3>
            <p>Project Manager</p>
            <p>Ensures every project runs smoothly and on time</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
