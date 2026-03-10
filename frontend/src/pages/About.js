import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, BookOpen } from 'lucide-react';

const About = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  return (
    <div className="py-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="about-page">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-primary font-heading mb-6">
            About Us
          </h1>
          <div className="w-24 h-1 bg-secondary mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.pexels.com/photos/35204925/pexels-photo-35204925.jpeg"
              alt="Café Interior"
              className="w-full h-auto rounded-2xl shadow-[0_8px_24px_rgba(74,44,42,0.12)]"
              data-testid="about-image"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-medium text-primary font-heading mb-4">
                  Our Story
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-stone-600">
                  <p>
                    Chennapatnam Filter Coffee was created to celebrate the timeless tradition of
                    South Indian coffee culture.
                  </p>
                  <p>
                    Our goal is simple — to serve the best filter coffee in a welcoming environment
                    where people can relax and enjoy quality time.
                  </p>
                  <p>
                    Every cup of coffee is brewed using the traditional filter method that brings out
                    the rich aroma and deep flavor loved by generations.
                  </p>
                  <p>
                    Whether you are stopping by for a quick morning coffee or spending time with
                    friends, our café offers the perfect place to unwind.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100"
            data-testid="mission-card"
          >
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-secondary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-medium text-primary font-heading mb-4">
              Our Mission
            </h2>
            <p className="text-base leading-relaxed text-stone-600">
              To provide authentic South Indian coffee experiences while delivering excellent service
              and a comfortable café atmosphere.
            </p>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100"
            data-testid="vision-card"
          >
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
              <Eye className="w-8 h-8 text-secondary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-medium text-primary font-heading mb-4">
              Our Vision
            </h2>
            <p className="text-base leading-relaxed text-stone-600">
              To become one of the most loved coffee destinations in Visakhapatnam.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;