// Menu page component - displays restaurant menu with categorized dishes
// Features interactive category navigation and detailed dish information with images

import React, { useState } from 'react';
import './Menu.css';

const Menu = () => {
  // State to track active menu category (appetizers, mains, desserts, beverages)
  const [activeCategory, setActiveCategory] = useState('appetizers');

  // Complete menu data organized by category
  const menuData = {
    appetizers: [
      {
        name: 'Crispy Calamari',
        description: 'Fresh squid rings with marinara sauce and lemon',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1639024469010-44d77e559f7d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      },
      {
        name: 'Bacon-Wrapped Scallops',
        description: 'Jumbo scallops wrapped in applewood smoked bacon',
        price: 16.99,
        image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop'
      },
      {
        name: 'Truffle Arancini',
        description: 'Crispy risotto balls with truffle oil and parmesan',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop'
      },
      {
        name: 'Burrata Caprese',
        description: 'Fresh burrata with heirloom tomatoes and basil',
        price: 13.99,
        image: 'https://cdn.pixabay.com/photo/2020/07/06/18/02/mozzarella-salad-5377848_1280.jpg'
      }
    ],
    mains: [
      {
        name: 'Grilled Atlantic Salmon',
        description: 'Fresh salmon with lemon herb butter and seasonal vegetables',
        price: 28.99,
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      },
      {
        name: 'Prime Ribeye Steak',
        description: '12oz ribeye with garlic mashed potatoes and grilled asparagus',
        price: 42.99,
        image: 'https://images.unsplash.com/photo-1432139509613-5c4255815697?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      },
      {
        name: 'Lobster Ravioli',
        description: 'Handmade pasta filled with lobster in creamy tomato sauce',
        price: 32.99,
        image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop'
      },
      {
        name: 'Chicken Marsala',
        description: 'Pan-seared chicken with marsala wine sauce and mushrooms',
        price: 24.99,
        image: 'https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400&h=300&fit=crop'
      },
      {
        name: 'Vegetable Risotto',
        description: 'Creamy arborio rice with seasonal vegetables and parmesan',
        price: 22.99,
        image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop'
      }
    ],
    desserts: [
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center and vanilla ice cream',
        price: 9.99,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop'
      },
      {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with espresso and mascarpone',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop'
      },
      {
        name: 'Crème Brûlée',
        description: 'Rich custard with caramelized sugar top',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop'
      },
      {
        name: 'New York Cheesecake',
        description: 'Classic NY-style cheesecake with berry compote',
        price: 9.99,
        image: 'https://plus.unsplash.com/premium_photo-1723870824787-c6b4fc41eb43?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      }
    ],
    beverages: [
      {
        name: 'House Wine Selection',
        description: 'Red, white, and sparkling wines by the glass',
        price: 8.99,
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop'
      },
      {
        name: 'Craft Cocktails',
        description: 'Signature cocktails mixed by our expert bartenders',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop'
      },
      {
        name: 'Fresh Juices',
        description: 'Daily fresh-squeezed orange, apple, and seasonal juices',
        price: 5.99,
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop'
      },
      {
        name: 'Premium Coffee',
        description: 'Locally roasted coffee and espresso drinks',
        price: 4.99,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop'
      }
    ]
  };

  // Menu categories with icons for navigation
  const categories = [
    { id: 'appetizers', name: 'Appetizers', icon: '🥗' },
    { id: 'mains', name: 'Main Courses', icon: '🍽️' },
    { id: 'desserts', name: 'Desserts', icon: '🍰' },
    { id: 'beverages', name: 'Beverages', icon: '🍷' }
  ];

  return (
    <div className="menu-container">
      {/* Hero section with background image */}
      <div className="menu-hero">
        <h1>Our Menu</h1>
        <p>Discover our carefully crafted dishes made with the finest ingredients</p>
      </div>

      <div className="menu-content">
        {/* Category Navigation: Interactive buttons to filter menu items */}
        <div className="category-nav">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active category-btn-clicked' : ''}`}
              onClick={() => setActiveCategory(category.id)} // Update active category on click
            >
              <span className="category-icon">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items Display: Shows dishes based on selected category */}
        <div className="menu-items">
          <h2>{categories.find(c => c.id === activeCategory)?.name}</h2>
          <div className="items-grid">
            {menuData[activeCategory].map((item, index) => (
              <div key={index} className="menu-item-card">
                {/* Dish image with proper sizing */}
                <div className="item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                {/* Dish details: name, description, and price */}
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <span className="item-price">${item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dietary Information Section: Important notes for customers */}
        <div className="dietary-info">
          <h3>Dietary Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-icon">🌱</span>
              <p>Vegetarian options available</p>
            </div>
            <div className="info-item">
              <span className="info-icon">🥗</span>
              <p>Gluten-free dishes on request</p>
            </div>
            <div className="info-item">
              <span className="info-icon">🥜</span>
              <p>Please inform staff of any allergies</p>
            </div>
            <div className="info-item">
              <span className="info-icon">♨️</span>
              <p>All dishes prepared fresh to order</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
