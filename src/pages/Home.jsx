// Home page component - the main landing page for the restaurant website
// Features a hero section, restaurant story preview, featured dishes, testimonials, and call-to-action

import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section: Full-screen welcome with background image */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Welcome to Our Restaurant</h1>
            <p>Experience the finest dining in New York City</p>
            <div className="hero-buttons">
              {/* Primary CTA - direct link to menu */}
              <a href="/menu" className="btn-primary">View Menu</a>
              {/* Secondary CTA - direct link to reservation */}
              <a href="/contact" className="btn-secondary">Make Reservation</a>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section: Brief restaurant introduction */}
      <section className="about-preview">
        <div className="container">
          <div id="about-content">
            <div className="about-text">
              <h2>Our Story</h2>
              <p>
                Founded in 1985, our restaurant has been serving exceptional cuisine 
                for over 35 years. We combine traditional cooking methods with 
                modern innovation to create unforgettable dining experiences.
              </p>
              {/* Link to full About page */}
              <a href="/about" className="btn-outline">Learn More</a>
            </div>
            <div className="about-image">
              {/* Restaurant interior image */}
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop" alt="Restaurant interior" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section: Highlight popular menu items */}
      <section className="featured-dishes">
        <div className="container">
          <h2>Featured Dishes</h2>
          <div className="dishes-grid">
            {/* Featured dish 1: Grilled Salmon */}
            <div className="dish-card">
              <img src="https://images.unsplash.com/photo-1601314212732-047d4bdffd22?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Grilled Salmon" />
              <h3>Grilled Atlantic Salmon</h3>
              <p>Fresh salmon with lemon herb butter and seasonal vegetables</p>
              <span className="price">$28.99</span>
            </div>
            
            {/* Featured dish 2: Ribeye Steak */}
            <div className="dish-card">
              <img src="https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop" alt="Ribeye Steak" />
              <h3>Prime Ribeye Steak</h3>
              <p>12oz ribeye with garlic mashed potatoes and grilled asparagus</p>
              <span className="price">$42.99</span>
            </div>
            
            {/* Featured dish 3: Pasta Carbonara */}
            <div className="dish-card">
              <img src="https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop" alt="Pasta Carbonara" />
              <h3>Truffle Carbonara</h3>
              <p>House-made pasta with truffle cream sauce and crispy pancetta</p>
              <span className="price">$24.99</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section: Customer reviews and social proof */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Guests Say</h2>
          <div className="testimonials-grid">
            {/* Testimonial 1 */}
            <div className="testimonial-card">
              <p>"Absolutely incredible experience! The food was exceptional and the service was outstanding. Will definitely be back!"</p>
              <h4>Sarah Johnson</h4>
              <span>Food Blogger</span>
            </div>
            
            {/* Testimonial 2 */}
            <div className="testimonial-card">
              <p>"The best restaurant in the city! Every dish was perfectly prepared and the atmosphere was amazing."</p>
              <h4>Michael Chen</h4>
              <span>Local Foodie</span>
            </div>
            
            {/* Testimonial 3 */}
            <div className="testimonial-card">
              <p>"Celebrated our anniversary here and it was perfect. The staff made us feel so special!"</p>
              <h4>Emily & David</h4>
              <span>Regular Guests</span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section: Final prompt for visitors */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Experience Exceptional Dining?</h2>
          <p>Book your table today and discover why we're New York's favorite restaurant</p>
          <div className="cta-buttons">
            {/* Primary action - book a table */}
            <a href="/contact" className="btn-primary">Book a Table</a>
            {/* Secondary action - view full menu */}
            <a href="/menu" className="btn-secondary btn-final">View Menu</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
