import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Coffee, Leaf, Home as HomeIcon, Car, Star } from 'lucide-react';

const Home = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const specialties = [
    {
      icon: Coffee,
      title: 'Authentic Filter Coffee',
      description: 'Traditional South Indian brewing method for a strong and flavorful cup.',
    },
    {
      icon: Leaf,
      title: 'Fresh Ingredients',
      description: 'High-quality coffee beans and fresh milk used daily.',
    },
    {
      icon: HomeIcon,
      title: 'Relaxing Ambience',
      description: 'Comfortable seating and warm lighting perfect for relaxing.',
    },
    {
      icon: Car,
      title: 'Convenient Service',
      description: 'Dine-in, drive-through, takeout, and delivery options available.',
    },
  ];

  return (
    <div>
      <section
        className="min-h-[90vh] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-20 relative z-10"
        data-testid="hero-section"
      >
        {/* Coffee Steam Effect */}
        <div className="absolute top-20 left-10 pointer-events-none hidden lg:block">
          <div className="steam"></div>
          <div className="steam"></div>
          <div className="steam"></div>
        </div>

        <motion.div
          className="lg:col-span-5 space-y-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight font-heading luxury-gradient-text drop-shadow-[0_2px_30px_rgba(212,163,115,0.4)]">
            Authentic South Indian Filter Coffee in Visakhapatnam
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-[#F5F5DC]/90">
            Start your day with the rich aroma of freshly brewed filter coffee. At Chennapatnam
            Filter Coffee, we bring you the traditional taste of South India in a warm and welcoming
            café environment.
          </p>
          <div className="space-y-3 text-[#F5F5DC]/80">
            <p className="flex items-center gap-2">
              <Coffee className="w-5 h-5 text-[#D4A373] drop-shadow-[0_0_10px_rgba(212,163,115,0.6)]" /> Freshly brewed filter coffee
            </p>
            <p className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#D4A373] drop-shadow-[0_0_10px_rgba(212,163,115,0.6)]" /> Opens early at 5 AM
            </p>
            <p className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#D4A373] drop-shadow-[0_0_10px_rgba(212,163,115,0.6)]" /> Friendly service and peaceful ambience
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/menu"
              className="premium-button text-white rounded-full px-8 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(212,163,115,0.8)] text-center relative z-10"
              data-testid="view-menu-button"
            >
              View Menu
            </Link>
            <Link
              to="/contact"
              className="border-2 border-[#D4A373] text-[#F5F5DC] hover:bg-[#D4A373]/20 backdrop-blur-sm rounded-full px-8 py-3 font-medium transition-all duration-300 text-center relative z-10 hover:shadow-[0_0_20px_rgba(212,163,115,0.5)]"
              data-testid="get-directions-button"
            >
              Get Directions
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="premium-image-container golden-glow">
            <img
              src="https://images.unsplash.com/photo-1758387941825-a6ecaec9c14d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwxfHxzb3V0aCUyMGluZGlhbiUyMGZpbHRlciUyMGNvZmZlZSUyMGJyYXNzJTIwdHVtYmxlcnxlbnwwfHx8fDE3NzMxNjg4NDF8MA&ixlib=rb-4.1.0&q=85"
              alt="South Indian Filter Coffee"
              className="w-full h-auto rounded-2xl"
              data-testid="hero-image"
            />
          </div>
        </motion.div>
      </section>

      <section className="py-16 md:py-24 relative z-10" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight font-heading luxury-gradient-text mb-4">
              About Our Café
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4A373] to-transparent mx-auto shadow-[0_0_20px_rgba(212,163,115,0.6)]"></div>
          </motion.div>

          <motion.div
            {...fadeInUp}
            className="max-w-4xl mx-auto text-center space-y-4 text-base leading-relaxed text-[#F5F5DC]/85 glass-card p-8 rounded-3xl"
          >
            <p>
              At Chennapatnam Filter Coffee, we believe that great coffee brings people together. Our
              café offers the authentic taste of traditional South Indian filter coffee served fresh
              every day.
            </p>
            <p>
              Located at COCO Kailasagiri in MVP Colony, our café provides a cozy and relaxing
              atmosphere where you can enjoy your coffee, meet friends, or simply take a break from
              your busy day.
            </p>
            <p>
              With comfortable seating, warm lighting, and friendly service, we strive to create the
              perfect spot for coffee lovers in Visakhapatnam.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 relative z-10" data-testid="customer-love-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight font-heading luxury-gradient-text mb-4">
              Why Customers Love Us
            </h2>
            <div className="flex items-center justify-center gap-2 text-2xl mb-2">
              <Star className="w-6 h-6 text-[#D4A373] fill-[#D4A373] drop-shadow-[0_0_15px_rgba(212,163,115,0.8)]" />
              <span className="font-heading font-bold luxury-gradient-text">4.6 / 5</span>
            </div>
            <p className="text-[#F5F5DC]/70">Rated by our valued customers</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              'The ambience is perfect with warm lighting and comfy chairs.',
              'Service is super sweet and awesome.',
              'A peaceful place for tea and coffee lovers.',
              'Great place for family with tasty food.',
            ].map((feedback, index) => (
              <motion.div
                key={index}
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="glass-card premium-card p-6 rounded-2xl"
                data-testid={`customer-feedback-${index}`}
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#D4A373] fill-[#D4A373]" />
                  ))}
                </div>
                <p className="text-[#F5F5DC]/85 text-sm">"{feedback}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 relative z-10" data-testid="specialties-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight font-heading luxury-gradient-text mb-4">
              Our Specialties
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4A373] to-transparent mx-auto shadow-[0_0_20px_rgba(212,163,115,0.6)]"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialties.map((specialty, index) => {
              const Icon = specialty.icon;
              return (
                <motion.div
                  key={index}
                  {...fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card premium-card rounded-2xl p-8 text-center group"
                  data-testid={`specialty-${index}`}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#D4A373]/20 to-transparent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-[0_0_30px_rgba(212,163,115,0.4)] transition-all">
                    <Icon className="w-8 h-8 text-[#D4A373] drop-shadow-[0_0_10px_rgba(212,163,115,0.6)]" />
                  </div>
                  <h3 className="text-xl font-heading font-medium text-[#F5F5DC] mb-2">
                    {specialty.title}
                  </h3>
                  <p className="text-[#F5F5DC]/70 text-sm">{specialty.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;