// Services page component - displays all restaurant services and amenities
// Features comprehensive overview of dining options, private events, and special services

import React from 'react';
import './Services.css';

const Services = () => {
  return (
    <div className="services-container">
      {/* Hero section showcasing service excellence */}
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>Experience exceptional dining tailored to your every need</p>
      </div>

      <div className="services-content">
        {/* Main Services Grid: Primary dining and event services */}
        <section className="main-services">
          <h2>Dining Services</h2>
          <div className="services-grid">
            {/* Fine Dining Service */}
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=500&h=300&fit=crop" 
                  alt="Fine dining experience" 
                />
              </div>
              <div className="service-content">
                <h3>Fine Dining</h3>
                <p>
                  Experience our award-winning cuisine in an elegant atmosphere. 
                  Our main dining room offers the full menu with impeccable service 
                  and attention to every detail.
                </p>
                <div className="service-features-container">
                  <ul className="service-features">
                    <li>Full à la carte menu</li>
                    <li>Wine pairing recommendations</li>
                    <li>Live piano entertainment (weekends)</li>
                    <li>Dress code: Smart casual</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Private Dining Service */}
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1673081752959-addbc864f678?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="Private dining room" 
                />
              </div>
              <div className="service-content">
                <h3>Private Dining</h3>
                <p>
                  Intimate private rooms perfect for special celebrations, business 
                  meetings, or romantic dinners. Each room offers privacy with 
                  dedicated service.
                </p>
                <div className="service-features-container">
                  <ul className="service-features">
                    <li>3 private rooms (8-20 guests)</li>
                    <li>Custom menu options</li>
                    <li>Audio/visual equipment available</li>
                    <li>Personal sommelier service</li>
                  </ul>
                </div>  
              </div>
            </div>

            {/* Catering Service */}
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1555244162-803834f70033?w=500&h=300&fit=crop" 
                  alt="Catering service setup" 
                />
              </div>
              <div className="service-content">
                <h3>Catering Services</h3>
                <p>
                  Bring our exceptional cuisine to your location. We provide full-service 
                  catering for corporate events, weddings, and private parties with 
                  customizable menus and professional staff.
                </p>
                <div className="service-features-container">
                  <ul className="service-features">
                    <li>On-site and off-site catering</li>
                    <li>Buffet and plated service options</li>
                    <li>Full bar service available</li>
                    <li>Event planning assistance</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Special Services Section: Additional premium offerings */}
        <section className="special-services">
          <h2>Special Services</h2>
          <div className="special-grid">
            {/* Chef's Table Experience */}
            <div className="special-card">
              <div className="special-icon">👨‍🍳</div>
              <h3>Chef's Table</h3>
              <p>
                Exclusive 8-course tasting menu prepared by our executive chef 
                at a private table in our kitchen. Includes wine pairings and 
                behind-the-scenes kitchen tour.
              </p>
              <span className="special-note">Advance reservation required</span>
            </div>

            {/* Wine Tasting Service */}
            <div className="special-card">
              <div className="special-icon">🍷</div>
              <h3>Wine Tastings</h3>
              <p>
                Guided wine tastings led by our certified sommelier. Choose from 
                themed tastings featuring local wines, international selections, 
                or specific varietals.
              </p>
              <span className="special-note">Groups of 4-12 people</span>
            </div>

            {/* Cooking Classes */}
            <div className="special-card">
              <div className="special-icon">📚</div>
              <h3>Cooking Classes</h3>
              <p>
                Learn techniques from our expert chefs in hands-on cooking classes. 
                Includes recipe cards, ingredient sourcing guide, and meal 
                with wine pairings.
              </p>
              <span className="special-note">Monthly schedule available</span>
            </div>

            {/* Corporate Events */}
            <div className="special-card">
              <div className="special-icon">🏢</div>
              <h3>Corporate Events</h3>
              <p>
                Professional event hosting for business meetings, client dinners, 
                and team celebrations. Includes presentation equipment and 
                customized service.
              </p>
              <span className="special-note">Full AV support included</span>
            </div>
          </div>
        </section>

        {/* Event Planning Section: Comprehensive event services */}
        <section className="event-planning">
          <h2>Event Planning Services</h2>
          <div className="event-content">
            <div className="event-info">
              <h3>Complete Event Solutions</h3>
              <p>
                From intimate gatherings to grand celebrations, our event planning team 
                handles every detail to create unforgettable experiences. We work with 
                trusted vendors and can accommodate special requests.
              </p>
              
              <div className="event-types">
                <h4>Events We Specialize In:</h4>
                <div className="service-features-container">
                  <ul>
                    <li>Wedding receptions and rehearsal dinners</li>
                    <li>Corporate meetings and presentations</li>
                    <li>Birthday celebrations and anniversaries</li>
                    <li>Holiday parties and seasonal events</li>
                    <li>Product launches and networking events</li>
                  </ul>
                </div>
              </div>

              <div className="event-capacity">
                <h4>Capacity & Layouts:</h4>
                <div className="service-features-container">
                  <ul>
                    <li>Main dining room: 80 guests</li>
                    <li>Private dining rooms: 8-20 guests each</li>
                    <li>Full restaurant buyout: 120 guests</li>
                    <li>Outdoor terrace: 40 guests (seasonal)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Amenities Section: Additional facilities and services */}
        <section className="amenities">
          <h2>Amenities & Facilities</h2>
          <div className="amenities-grid">
            <div className="amenity-item">
              <div className="amenity-icon">🚗</div>
              <h4>Valet Parking</h4>
              <p>Complimentary valet service for all guests</p>
            </div>
            <div className="amenity-item">
              <div className="amenity-icon">♿</div>
              <h4>Accessibility</h4>
              <p>Fully accessible with elevator and restrooms</p>
            </div>
            <div className="amenity-item">
              <div className="amenity-icon">📶</div>
              <h4>Wi-Fi</h4>
              <p>Complimentary high-speed internet throughout</p>
            </div>
            <div className="amenity-item">
              <div className="amenity-icon">🎵</div>
              <h4>Live Music</h4>
              <p>Weekend jazz performances and special events</p>
            </div>
            <div className="amenity-item">
              <div className="amenity-icon">🌿</div>
              <h4>Outdoor Seating</h4>
              <p>Seasonal terrace dining available</p>
            </div>
            <div className="amenity-item">
              <div className="amenity-icon">🍾</div>
              <h4>Full Bar</h4>
              <p>Signature cocktails and extensive wine list</p>
            </div>
          </div>
        </section>

        {/* Booking Information Section: How to reserve services */}
        <section className="booking-info">
          <h2>How to Book</h2>
          <div className="booking-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h4>Contact Us</h4>
              <p>Call (555) 123-4567 or email events@restaurant.com</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h4>Consultation</h4>
              <p>Discuss your needs with our event coordinator</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h4>Custom Planning</h4>
              <p>Receive personalized menu and service recommendations</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h4>Confirmation</h4>
              <p>Secure your booking with deposit and finalize details</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;