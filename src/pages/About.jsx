// About page component - displays restaurant story, team, and values
// Features restaurant history, chef profiles, and company mission

import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      {/* Hero section with restaurant ambiance */}
      <div className="about-hero">
        <h1>About Us</h1>
        <p>Discover the story behind our passion for exceptional dining</p>
      </div>

      <div className="about-content">
        {/* Restaurant Story Section: Founding history and mission */}
        <section className="story-section">
          <div className="story-content">
            <h2>Our Story</h2>
            <p> 
              Founded in 2010 by Chef Michael and Sarah Thompson, our restaurant began as a small 
              family-owned bistro with a simple vision: to create extraordinary dining experiences 
              using locally-sourced ingredients and time-honored cooking techniques.
            </p>
            <p>
              What started as a 20-seat establishment has grown into a celebrated destination 
              restaurant, while maintaining our commitment to quality, sustainability, and 
              personalized service that makes every guest feel like family.
            </p>
            <p>
              Our philosophy centers on the belief that great food brings people together, and 
              every dish we serve tells a story of tradition, innovation, and the rich culinary 
              heritage of our region.
            </p>
          </div>
          <div className="story-image">
            <img 
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&h=400&fit=crop" 
              alt="Restaurant interior showing warm ambiance" 
            />
          </div>
        </section>

        {/* Team Section: Chef and key staff profiles */}
        <section className="team-section">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            {/* Executive Chef Profile */}
            <div className="team-member">
              <div className="member-image">
                <img 
                  src="https://images.unsplash.com/photo-1706860049861-9d8be9dfee7a?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="Executive Chef Michael Thompson" 
                />
              </div>
              <div className="member-info">
                <h3>Michael Thompson</h3>
                <p className="member-title">Executive Chef & Co-Founder</p>
                <p>
                  With 25 years of culinary experience across Europe and North America, 
                  Chef Michael brings classical French techniques together with modern 
                  American flavors to create our signature dishes.
                </p>
              </div>
            </div>

            {/* Restaurant Manager Profile */}
            <div className="team-member">
              <div className="member-image">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop" 
                  alt="Sarah Thompson, Restaurant Manager" 
                />
              </div>
              <div className="member-info">
                <h3>Sarah Thompson</h3>
                <p className="member-title">Restaurant Manager & Co-Founder</p>
                <p>
                  Sarah's background in hospitality management and wine expertise ensures 
                  every guest receives impeccable service and the perfect wine pairing 
                  for their meal.
                </p>
              </div>
            </div>

            {/* Head Sommelier Profile */}
            <div className="team-member">
              <div className="member-image">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" 
                  alt="David Chen, Head Sommelier" 
                />
              </div>
              <div className="member-info">
                <h3>David Chen</h3>
                <p className="member-title">Head Sommelier</p>
                <p>
                  Certified sommelier with over 15 years of experience curating wine lists 
                  for fine dining establishments. David's passion for wine education enhances 
                  every dining experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section: Core principles and commitments */}
        <section className="values-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            {/* Quality commitment */}
            <div className="value-item">
              <div className="value-icon">🌟</div>
              <h3>Excellence</h3>
              <p>
                We never compromise on quality, from sourcing the finest ingredients to 
                presenting each dish with artistic precision.
              </p>
            </div>

            {/* Sustainability commitment */}
            <div className="value-item">
              <div className="value-icon">🌱</div>
              <h3>Sustainability</h3>
              <p>
                Committed to sustainable practices, we partner with local farms and 
                fisheries to minimize our environmental impact.
              </p>
            </div>

            {/* Community commitment */}
            <div className="value-item">
              <div className="value-icon">🤝</div>
              <h3>Community</h3>
              <p>
                We believe in giving back to our community through local partnerships, 
                charity events, and supporting regional food producers.
              </p>
            </div>

            {/* Innovation commitment */}
            <div className="value-item">
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>
                While honoring traditional techniques, we continuously explore new 
                flavors and presentation methods to surprise and delight our guests.
              </p>
            </div>
          </div>
        </section>

        {/* Awards and Recognition Section */}
        <section className="awards-section">
          <h2>Awards & Recognition</h2>
          <div className="awards-content">
            <div className="award-item">
              <span className="award-year">2023</span>
              <h4>Michelin Star</h4>
              <p>Awarded for exceptional cuisine and service</p>
            </div>
            <div className="award-item">
              <span className="award-year">2022</span>
              <h4>Best Fine Dining</h4>
              <p>City's Choice Awards</p>
            </div>
            <div className="award-item">
              <span className="award-year">2021</span>
              <h4>Sustainable Restaurant</h4>
              <p>Green Dining Association</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;