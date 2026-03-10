import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1758387941825-a6ecaec9c14d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwxfHxzb3V0aCUyMGluZGlhbiUyMGZpbHRlciUyMGNvZmZlZSUyMGJyYXNzJTIwdHVtYmxlcnxlbnwwfHx8fDE3NzMxNjg4NDF8MA&ixlib=rb-4.1.0&q=85',
      title: 'Traditional Filter Coffee',
      description: 'Served in authentic steel tumbler and davara',
    },
    {
      url: 'https://images.unsplash.com/photo-1668236482744-b48b28650f12?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwyfHxzb3V0aCUyMGluZGlhbiUyMGZpbHRlciUyMGNvZmZlZSUyMGJyYXNzJTIwdHVtYmxlcnxlbnwwfHx8fDE3NzMxNjg4NDF8MA&ixlib=rb-4.1.0&q=85',
      title: 'Coffee Making Process',
      description: 'Traditional brewing method for authentic taste',
    },
    {
      url: 'https://images.pexels.com/photos/35204925/pexels-photo-35204925.jpeg',
      title: 'Café Interior',
      description: 'Warm and inviting ambience',
    },
    {
      url: 'https://images.pexels.com/photos/30564862/pexels-photo-30564862.jpeg',
      title: 'Café Ambience',
      description: 'Comfortable seating for our guests',
    },
    {
      url: 'https://images.pexels.com/photos/13725271/pexels-photo-13725271.jpeg',
      title: 'Happy Customers',
      description: 'Enjoying their favorite beverages',
    },
    {
      url: 'https://images.unsplash.com/photo-1771770083589-0a6f61adcf65?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBiaXNjdWl0cyUyMHRlYSUyMHRpbWV8ZW58MHx8fHwxNzczMTY4ODk0fDA&ixlib=rb-4.1.0&q=85',
      title: 'Snacks & Treats',
      description: 'Delicious accompaniments for your beverage',
    },
  ];

  return (
    <div className="py-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="gallery-page">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-primary font-heading mb-6">
            Gallery
          </h1>
          <div className="w-24 h-1 bg-secondary mx-auto mb-4"></div>
          <p className="text-lg md:text-xl leading-relaxed text-stone-600 max-w-3xl mx-auto">
            Experience our café through these moments
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <motion.div
              key={index}
              {...fadeInUp}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
              data-testid={`gallery-item-${index}`}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-xl font-heading font-bold text-white mb-2">{image.title}</h3>
                <p className="text-stone-200 text-sm">{image.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center bg-stone-50 rounded-2xl p-8"
        >
          <p className="text-stone-600 text-lg mb-4">
            Visit us to experience the authentic South Indian coffee culture
          </p>
          <a
            href="/contact"
            className="inline-block bg-primary text-primary-foreground hover:bg-primary-hover rounded-full px-8 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            data-testid="visit-us-button"
          >
            Visit Us
          </a>
        </motion.div>
      </section>
    </div>
  );
};

export default Gallery;