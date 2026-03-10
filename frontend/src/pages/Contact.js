import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API}/newsletter`, { email });
      toast.success('Thank you for subscribing to our newsletter!');
      setEmail('');
    } catch (error) {
      if (error.response?.status === 400) {
        toast.error('This email is already subscribed!');
      } else {
        toast.error('Failed to subscribe. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="contact-page">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-primary font-heading mb-6">
            Visit Us
          </h1>
          <div className="w-24 h-1 bg-secondary mx-auto mb-4"></div>
          <p className="text-lg md:text-xl leading-relaxed text-stone-600 max-w-3xl mx-auto">
            Stop by for a fresh cup of authentic filter coffee
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100"
              data-testid="address-card"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-medium text-primary mb-2">Address</h2>
                  <p className="text-stone-600 leading-relaxed">
                    Indian Oil Corporation Ltd<br />
                    COCO Kailasagiri, MVP Colony<br />
                    Visakhapatnam, Andhra Pradesh 530017
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100"
              data-testid="hours-card"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-medium text-primary mb-2">
                    Opening Hours
                  </h2>
                  <p className="text-stone-600 leading-relaxed">
                    Everyday: <span className="font-medium text-primary">5:00 AM – 10:00 PM</span>
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100"
              data-testid="contact-info-card"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-medium text-primary mb-2">Contact</h2>
                  <a
                    href="tel:9966694748"
                    className="text-stone-600 hover:text-secondary transition-colors"
                    data-testid="phone-link"
                  >
                    99666 94748
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.4 }}
              className="bg-stone-50 rounded-2xl p-8"
            >
              <h3 className="text-xl font-heading font-medium text-primary mb-4">
                Services Available
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {['Dine-In', 'Drive-Through', 'Takeout', 'No-Contact Delivery'].map((service, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2"
                    data-testid={`service-${index}`}
                  >
                    <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    <span className="text-stone-600">{service}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-2 shadow-sm border border-stone-100 overflow-hidden"
            data-testid="map-container"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.0!2d83.34!3d17.74!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQ0JzI0LjAiTiA4M8KwMjAnMjQuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="600"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
              title="Chennapatnam Filter Coffee Location"
            />
          </motion.div>
        </div>

        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.6 }}
          className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center"
          data-testid="newsletter-section"
        >
          <Mail className="w-12 h-12 mx-auto mb-4 text-secondary" />
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-stone-300 mb-6 max-w-2xl mx-auto">
            Get updates about special offers, new menu items, and events
          </p>
          <form
            onSubmit={handleNewsletterSubmit}
            className="max-w-md mx-auto flex gap-4"
            data-testid="newsletter-form"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="flex-1 bg-white text-[#291C16] border-0 rounded-full px-6 py-3 focus:ring-2 focus:ring-secondary outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="newsletter-email-input"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-secondary text-secondary-foreground hover:bg-secondary-hover rounded-full px-8 py-3 font-medium transition-all duration-300 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              data-testid="newsletter-submit-button"
            >
              {submitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        </motion.div>

        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.7 }}
          className="mt-12 text-center"
        >
          <a
            href="https://www.google.com/maps/place/P8VV%2B6M+Visakhapatnam,+Andhra+Pradesh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-secondary text-secondary-foreground hover:bg-secondary-hover rounded-full px-8 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg mr-4"
            data-testid="directions-button"
          >
            Get Directions
          </a>
          <a
            href="tel:9966694748"
            className="inline-block bg-primary text-primary-foreground hover:bg-primary-hover rounded-full px-8 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            data-testid="call-now-button"
          >
            Call Now
          </a>
        </motion.div>
      </section>
    </div>
  );
};

export default Contact;