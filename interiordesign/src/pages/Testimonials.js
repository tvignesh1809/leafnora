import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "Downtown Apartment",
      rating: 5,
      text: "InteriorDesign Co. transformed my small apartment into a stunning space that feels so much larger. Their attention to detail and creative solutions exceeded my expectations!",
      image: "https://images.unsplash.com/photo-1494790108755-2616b332-3x.jpg?w=100&h=100&fit=crop"
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "Suburban Family Home",
      rating: 5,
      text: "Working with this team was an absolute pleasure. They listened to our needs and created a beautiful, functional home that perfectly suits our family's lifestyle.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      location: "Modern Office Space",
      rating: 5,
      text: "Our office redesign has completely transformed our work environment. The team's creativity and professionalism made the entire process smooth and enjoyable.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    },
    {
      id: 4,
      name: "David Williams",
      location: "Luxury Penthouse",
      rating: 5,
      text: "The attention to detail and quality of work was exceptional. They created a sophisticated space that perfectly reflects our style and exceeds our dreams.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    },
    {
      id: 5,
      name: "Lisa Thompson",
      location: "Restaurant Renovation",
      rating: 5,
      text: "Our restaurant renovation was a huge success! The design perfectly captures our brand and has significantly increased customer satisfaction and business.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop"
    },
    {
      id: 6,
      name: "James Anderson",
      location: "Historic Home",
      rating: 5,
      text: "They beautifully balanced modern amenities with historic charm. The result is a stunning home that honors its past while embracing contemporary living.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
    }
  ];

  return (
    <div className="testimonials-container">
      <section className="testimonials-hero">
        <h1>Client Testimonials</h1>
        <p className="testimonials-subtitle">What Our Clients Say About Us</p>
      </section>

      <section className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="testimonial-header">
              <img src={testimonial.image} alt={testimonial.name} />
              <div className="testimonial-info">
                <h3>{testimonial.name}</h3>
                <p>{testimonial.location}</p>
                <div className="rating">
                  {'★'.repeat(testimonial.rating)}
                </div>
              </div>
            </div>
            <p className="testimonial-text">"{testimonial.text}"</p>
          </div>
        ))}
      </section>

      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <h3>200+</h3>
            <p>Projects Completed</p>
          </div>
          <div className="stat-item">
            <h3>98%</h3>
            <p>Client Satisfaction</p>
          </div>
          <div className="stat-item">
            <h3>8+</h3>
            <p>Years of Experience</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Happy Clients</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Join Our Satisfied Clients</h2>
        <p>Experience the difference of working with InteriorDesign Co. Contact us today!</p>
        <a href="/contact" className="btn btn-primary">Start Your Project</a>
      </section>
    </div>
  );
};

export default Testimonials;
