// Main App component that sets up React Router for the restaurant website
// This is the root component that manages navigation between all pages

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

function App() {
  return (
    // Router wrapper enables client-side routing
    <Router>
      <div className="App">
        {/* Navigation component appears on all pages */}
        <Navbar />
        
        {/* Route definitions for each page */}
        <Routes>
          {/* Home page - landing page with hero section */}
          <Route path="/" element={<Home />} />
          
          {/* Menu page - displays all restaurant dishes by category */}
          <Route path="/menu" element={<Menu />} />
          
          {/* About page - restaurant story and team information */}
          <Route path="/about" element={<About />} />
          
          {/* Services page - all dining and event services offered */}
          <Route path="/services" element={<Services />} />
          
          {/* Contact page - reservation form and contact information */}
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
