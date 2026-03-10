import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Leaf, Cookie } from 'lucide-react';

const Menu = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const coffeeItems = [
    { name: 'Classic Filter Coffee', price: 30, description: 'Traditional South Indian strong filter coffee' },
    { name: 'Special Filter Coffee', price: 40, description: 'Extra rich and aromatic coffee with creamy milk' },
    { name: 'Strong Coffee', price: 35, description: 'Perfect for those who love bold flavors' },
    { name: 'Milk Coffee', price: 30, description: 'Smooth and balanced coffee with milk' },
  ];

  const teaItems = [
    { name: 'Masala Tea', price: 20, description: 'Traditional tea brewed with aromatic spices' },
    { name: 'Ginger Tea', price: 20, description: 'Refreshing tea with natural ginger flavor' },
    { name: 'Classic Tea', price: 15, description: 'Simple and refreshing everyday tea' },
  ];

  const snackItems = [
    { name: 'Samosa', price: 15, description: 'Crispy snack filled with spiced potatoes' },
    { name: 'Biscuits & Bakery Items', price: '10-20', description: 'Perfect to enjoy with coffee or tea' },
    { name: 'Light Snacks', price: '20-40', description: 'Quick bites for a light refreshment' },
  ];

  const MenuCategory = ({ title, items, icon: Icon, delay = 0 }) => (
    <motion.div
      {...fadeInUp}
      transition={{ delay }}
      className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100"
      data-testid={`menu-category-${title.toLowerCase().replace(/\s/g, '-')}`}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
          <Icon className="w-6 h-6 text-secondary" />
        </div>
        <h2 className="text-2xl md:text-3xl font-medium text-primary font-heading">{title}</h2>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex justify-between items-center border-l-4 border-transparent hover:border-secondary"
            data-testid={`menu-item-${index}`}
          >
            <div className="flex-1">
              <h3 className="text-lg font-heading font-medium text-primary mb-1">{item.name}</h3>
              <p className="text-sm text-stone-600">{item.description}</p>
            </div>
            <div className="text-right ml-4">
              <span className="text-2xl font-heading font-bold text-secondary">₹{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="py-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="menu-page">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-primary font-heading mb-6">
            Our Menu
          </h1>
          <div className="w-24 h-1 bg-secondary mx-auto mb-4"></div>
          <p className="text-lg md:text-xl leading-relaxed text-stone-600 max-w-3xl mx-auto">
            Discover our carefully curated selection of traditional South Indian beverages and snacks
          </p>
        </motion.div>

        <div className="space-y-8">
          <MenuCategory title="Coffee" items={coffeeItems} icon={Coffee} delay={0.1} />
          <MenuCategory title="Tea" items={teaItems} icon={Leaf} delay={0.2} />
          <MenuCategory title="Snacks & Quick Bites" items={snackItems} icon={Cookie} delay={0.3} />
        </div>

        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center bg-stone-50 rounded-2xl p-8"
        >
          <p className="text-stone-600 text-lg">
            All our items are freshly prepared with quality ingredients.
            <br />
            <span className="text-secondary font-medium">Visit us to experience authentic flavors!</span>
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default Menu;