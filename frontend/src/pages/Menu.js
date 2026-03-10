import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Coffee, Leaf, Cookie, Milk, Beer, UtensilsCrossed, Drumstick, Egg, Salad, CupSoda } from 'lucide-react';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const coffeeItems = [
    { name: 'Filter Coffee', price: 30 },
    { name: 'Premium Filter Coffee', price: 40 },
    { name: 'Black Coffee', price: 40 },
    { name: 'Black Coffee Regular', price: 30 },
    { name: 'Cold Coffee', price: 130 },
    { name: 'Caramel Cold Coffee', price: 150 },
    { name: 'Chocolate Cold Coffee', price: 150 },
    { name: 'Nutella Cold Coffee', price: 150 },
    { name: 'Sukku Coffee Premium', price: 40 },
    { name: 'Thati Bellam Premium Coffee', price: 40 },
    { name: 'Staff Filter Coffee Small', price: 20 },
    { name: 'Staff Premium Coffee', price: 30 },
  ];

  const teaItems = [
    { name: 'Tea Premium', price: 30 },
    { name: 'Small Tea', price: 20 },
    { name: 'Staff Tea', price: 15 },
    { name: 'Black Tea', price: 40 },
    { name: 'Bellam Tea', price: 40 },
    { name: 'Badam Tea', price: 40 },
    { name: 'Green Tea', price: 40 },
    { name: 'Spl. Masala Green Tea', price: 40 },
    { name: 'Lemon Tea', price: 40 },
  ];

  const milkItems = [
    { name: 'Badam Milk 30', price: 30 },
    { name: 'Badam Milk 40', price: 40 },
    { name: 'Badam Milk (Hot)', price: 40 },
    { name: 'Special Badam Milk (Cold)', price: 120 },
    { name: 'Special Pista Milk (Cold)', price: 130 },
    { name: 'Special Rose Milk (Cold)', price: 100 },
    { name: 'Hot Milk (Bellam)', price: 40 },
    { name: 'Hot Milk (Sugar)', price: 20 },
    { name: 'Sukku Milk Premium', price: 40 },
    { name: 'Ragi Malt (Hot)', price: 30 },
    { name: 'Horlicks / Boost Premium', price: 50 },
    { name: 'Hot Chocolate', price: 40 },
  ];

  const milkshakeItems = [
    { name: 'Badam Milkshake', price: 120 },
    { name: 'Chocolate Milkshake', price: 120 },
    { name: 'Vanilla Milkshake', price: 120 },
    { name: 'Strawberry Milkshake', price: 120 },
    { name: 'Mango Milkshake', price: 120 },
    { name: 'Black Currant Milkshake', price: 130 },
    { name: 'Blue Berry Milkshake', price: 130 },
    { name: 'Special Rose Milkshake', price: 130 },
    { name: 'Spl. Pista Milkshake', price: 130 },
    { name: 'Oreo Milkshake', price: 150 },
    { name: 'Kit Kat Milkshake', price: 150 },
    { name: 'Raseberry Milkshake', price: 150 },
    { name: 'Tango Mango Milkshake', price: 120 },
  ];

  const lassiItems = [
    { name: 'Sweet Lassi', price: 80 },
    { name: 'Mango Lassi', price: 100 },
    { name: 'Orange Lassi', price: 100 },
    { name: 'Chocolate Lassi', price: 120 },
    { name: 'Black Currant Lassi', price: 120 },
    { name: 'Strawberry Lassi', price: 120 },
    { name: 'Dry Fruit Lassi', price: 150 },
  ];

  const drinksItems = [
    { name: 'Cola Rola Cola', price: 30 },
    { name: 'Sprite 20', price: 20 },
    { name: 'Sprite 40', price: 40 },
    { name: 'Sprite 50', price: 50 },
    { name: 'Thumbs Up 20', price: 20 },
    { name: 'Thumbs Up 40', price: 40 },
    { name: 'Thumbs Up 50', price: 50 },
    { name: 'Maaza 600ml', price: 40 },
    { name: 'Cold Drink 10', price: 10 },
    { name: 'Cold Drink 20', price: 20 },
    { name: 'Cold Drink 50', price: 50 },
    { name: 'Cold Drink 100', price: 100 },
    { name: 'Cold Drink Tin', price: 40 },
    { name: 'Red Bull Big', price: 165 },
    { name: 'Red Bull Small', price: 125 },
    { name: 'Ocean Blue', price: 130 },
    { name: 'Goli Soda', price: 35 },
    { name: 'Waterbot 10', price: 10 },
    { name: 'Waterbot 20', price: 20 },
    { name: 'Waterbot 30', price: 30 },
    { name: 'Virgin Mojito', price: 130 },
    { name: 'Tango Mango Mojito', price: 120 },
    { name: 'Masala Lemonade', price: 120 },
    { name: 'Watermelon Slush', price: 80 },
    { name: 'Kala Khatta Slush', price: 80 },
    { name: 'Chilli Guava Squash', price: 80 },
    { name: 'Green Apple', price: 120 },
  ];

  const snacksItems = [
    { name: 'Aloo Samosa', price: 20 },
    { name: 'Corn Samosa', price: 15 },
    { name: 'Onion Samosa', price: 15 },
    { name: 'Egg Puff', price: 30 },
    { name: 'Veg Puff', price: 25 },
    { name: 'Biscuit', price: 9 },
    { name: 'Biscuits Dark Fantasy', price: 30 },
    { name: 'Dark Fantasy Choco', price: 15 },
    { name: 'Hide & Seek Biscuits', price: 30 },
    { name: 'Bar Chocolate Granola', price: 52 },
    { name: 'Chips', price: 50 },
    { name: 'Popcorn', price: 30 },
    { name: 'Cheese Pop Corn', price: 40 },
    { name: 'Masala Pop Corn', price: 40 },
    { name: 'Sweet Corn', price: 50 },
    { name: 'Masala Sweet Corn', price: 60 },
    { name: 'French Fries', price: 130 },
    { name: 'Peri Peri French Fries', price: 150 },
    { name: 'Cheese Balls', price: 120 },
    { name: 'Jalapano Cheese Balls', price: 120 },
    { name: 'Veggie Stix', price: 100 },
  ];

  const chickenItems = [
    { name: 'Apollo Fish', price: 200 },
    { name: 'Chicken Boneless Kebab', price: 250 },
    { name: 'Chicken Burger', price: 70 },
    { name: 'Chicken French Fries', price: 200 },
    { name: 'Chicken Joint', price: 180 },
    { name: 'Chicken Lollipop', price: 150 },
    { name: 'Chicken Maggi', price: 150 },
    { name: 'Chicken Nuggets', price: 220 },
    { name: 'Chicken Popcorn', price: 200 },
    { name: 'Chicken Roll', price: 60 },
    { name: 'Chicken Sandwich', price: 150 },
    { name: 'Chicken Wings', price: 200 },
    { name: 'Chicken Egg Kulfi', price: 150 },
    { name: 'Steamed Chicken Momos', price: 150 },
    { name: 'Fried Chicken Momos', price: 130 },
  ];

  const eggItems = [
    { name: 'Boiled Egg', price: 12 },
    { name: 'Egg Omlet', price: 100 },
    { name: 'Bread Omlet', price: 120 },
    { name: 'Egg 65', price: 120 },
    { name: 'Chilli Egg', price: 180 },
    { name: 'Egg Maggi', price: 100 },
    { name: 'Egg Kulfi Hot', price: 100 },
    { name: 'Egg Cheese Sandwich', price: 130 },
  ];

  const vegItems = [
    { name: 'Veg Burger', price: 60 },
    { name: 'Veg Maggi', price: 80 },
    { name: 'Veg Nuggets', price: 200 },
    { name: 'Steamed Veg Momos', price: 130 },
    { name: 'Fried Veg Momos', price: 100 },
    { name: 'Paneer Roll', price: 60 },
    { name: 'Cheese Tomato Chilli Sandwich', price: 120 },
    { name: 'Corn Cheese Sandwich', price: 130 },
    { name: 'Paneer Cheese Sandwich', price: 130 },
    { name: 'Chocolate Sandwich', price: 120 },
  ];

  const confectioneryItems = [
    { name: 'Kinder Joy', price: 45 },
    { name: 'Orbit', price: 45 },
    { name: 'Kit Kat Dark', price: 220 },
    { name: 'Kit Kat Double Choco', price: 120 },
    { name: 'Chocolate Big', price: 90 },
    { name: 'Chocolate Small', price: 50 },
    { name: 'Vanilla Big', price: 90 },
    { name: 'Vanilla Small', price: 50 },
    { name: 'Butter Scotch Big', price: 90 },
    { name: 'Butter Scotch Small', price: 50 },
    { name: 'Black Currant Big', price: 100 },
    { name: 'Caramel Nuts Big', price: 90 },
    { name: 'Caramel Nuts Small', price: 50 },
    { name: 'Honey Almond Big', price: 90 },
    { name: 'Honey Almond Small', price: 50 },
  ];

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'coffee', label: 'Coffee & Hot Beverages', icon: Coffee, items: coffeeItems },
    { id: 'tea', label: 'Tea', icon: Leaf, items: teaItems },
    { id: 'milk', label: 'Milk & Health Drinks', icon: Milk, items: milkItems },
    { id: 'milkshakes', label: 'Milkshakes', icon: Beer, items: milkshakeItems },
    { id: 'lassi', label: 'Lassi', icon: Beer, items: lassiItems },
    { id: 'drinks', label: 'Cold Drinks & Beverages', icon: CupSoda, items: drinksItems },
    { id: 'snacks', label: 'Snacks & Quick Bites', icon: Cookie, items: snacksItems },
    { id: 'chicken', label: 'Chicken Items', icon: Drumstick, items: chickenItems },
    { id: 'egg', label: 'Egg Items', icon: Egg, items: eggItems },
    { id: 'veg', label: 'Vegetarian Items', icon: Salad, items: vegItems },
    { id: 'confectionery', label: 'Chocolates & Ice Cream', icon: Cookie, items: confectioneryItems },
  ];

  const allItems = [
    ...coffeeItems,
    ...teaItems,
    ...milkItems,
    ...milkshakeItems,
    ...lassiItems,
    ...drinksItems,
    ...snacksItems,
    ...chickenItems,
    ...eggItems,
    ...vegItems,
    ...confectioneryItems,
  ];

  const displayItems = activeCategory === 'all' 
    ? allItems 
    : categories.find(cat => cat.id === activeCategory)?.items || [];

  const MenuCategory = ({ title, items, icon: Icon }) => (
    <motion.div
      {...fadeInUp}
      className="glass-card rounded-2xl p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-[#D4A373]/20 to-transparent rounded-full flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#D4A373] drop-shadow-[0_0_10px_rgba(212,163,115,0.6)]" />
        </div>
        <h2 className="text-xl md:text-2xl font-medium font-heading luxury-gradient-text">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="menu-item-premium bg-[rgba(255,255,255,0.02)] rounded-lg p-4 hover:bg-[rgba(212,163,115,0.08)] transition-all duration-300 flex justify-between items-center border-l-2 border-transparent hover:border-[#D4A373]"
            data-testid={`menu-item-${index}`}
          >
            <h3 className="text-sm font-medium text-[#F5F5DC] flex-1 pr-2">{item.name}</h3>
            <span className="text-lg font-heading font-bold text-[#D4A373] whitespace-nowrap drop-shadow-[0_0_10px_rgba(212,163,115,0.4)]">₹{item.price}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="py-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" data-testid="menu-page">
        <motion.div {...fadeInUp} className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight font-heading luxury-gradient-text mb-6">
            Our Menu
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4A373] to-transparent mx-auto shadow-[0_0_20px_rgba(212,163,115,0.6)] mb-4"></div>
          <p className="text-lg md:text-xl leading-relaxed text-[#F5F5DC]/80 max-w-3xl mx-auto">
            Discover our extensive selection of beverages, snacks, and delicious food items
          </p>
        </motion.div>

        <motion.div 
          {...fadeInUp}
          className="mb-8 flex flex-wrap gap-2 justify-center"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'premium-button text-white shadow-[0_0_30px_rgba(212,163,115,0.6)] relative z-10'
                  : 'glass-card text-[#F5F5DC] hover:bg-[rgba(212,163,115,0.1)]'
              }`}
              data-testid={`category-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {activeCategory === 'all' ? (
          <div className="space-y-8">
            {categories.slice(1).map((category) => (
              <MenuCategory
                key={category.id}
                title={category.label}
                items={category.items}
                icon={category.icon}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {categories
              .filter(cat => cat.id === activeCategory)
              .map((category) => (
                <MenuCategory
                  key={category.id}
                  title={category.label}
                  items={category.items}
                  icon={category.icon}
                />
              ))}
          </div>
        )}

        <motion.div
          {...fadeInUp}
          className="mt-12 text-center glass-card rounded-2xl p-8 text-[#F5F5DC]"
        >
          <p className="text-lg mb-2">
            All our items are freshly prepared with quality ingredients.
          </p>
          <p className="text-[#D4A373] text-xl font-heading font-medium drop-shadow-[0_0_10px_rgba(212,163,115,0.6)]">
            Visit us to experience authentic flavors!
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default Menu;