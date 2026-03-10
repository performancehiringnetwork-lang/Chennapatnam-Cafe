import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    review_text: '',
    visit_type: 'Dine-in',
  });
  const [submitting, setSubmitting] = useState(false);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${API}/reviews`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API}/reviews`, formData);
      toast.success('Thank you for your review!');
      setFormData({
        name: '',
        email: '',
        rating: 5,
        review_text: '',
        visit_type: 'Dine-in',
      });
      fetchReviews();
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error('Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-secondary fill-secondary' : 'text-stone-300'
        }`}
      />
    ));
  };

  const handleStarClick = (rating) => {
    setFormData({ ...formData, rating });
  };

  return (
    <div className="py-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="reviews-page">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight text-primary font-heading mb-6">
            Customer Reviews
          </h1>
          <div className="w-24 h-1 bg-secondary mx-auto mb-4"></div>
          <p className="text-lg md:text-xl leading-relaxed text-stone-600 max-w-3xl mx-auto">
            We love hearing from our customers! Your feedback helps us improve and serve better coffee
            every day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <motion.h2
              {...fadeInUp}
              className="text-2xl md:text-3xl font-medium text-primary font-heading mb-6"
            >
              What Our Customers Say
            </motion.h2>

            {loading ? (
              <div className="text-center py-12" data-testid="reviews-loading">
                <p className="text-stone-600">Loading reviews...</p>
              </div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-12 bg-stone-50 rounded-2xl" data-testid="no-reviews">
                <p className="text-stone-600">No reviews yet. Be the first to share your experience!</p>
              </div>
            ) : (
              <div className="space-y-6" data-testid="reviews-list">
                {reviews.map((review, index) => (
                  <motion.div
                    key={review.id}
                    {...fadeInUp}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100"
                    data-testid={`review-${index}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-heading font-medium text-primary text-lg">{review.name}</h3>
                        <p className="text-sm text-stone-500">{review.visit_type}</p>
                      </div>
                      <div className="flex gap-1">{renderStars(review.rating)}</div>
                    </div>
                    <p className="text-stone-600">{review.review_text}</p>
                    <p className="text-xs text-stone-400 mt-3">
                      {new Date(review.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          <div>
            <motion.h2
              {...fadeInUp}
              className="text-2xl md:text-3xl font-medium text-primary font-heading mb-6"
            >
              Write Your Review
            </motion.h2>

            <motion.form
              {...fadeInUp}
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100"
              data-testid="review-form"
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-2" htmlFor="name">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-white border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    data-testid="review-name-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2" htmlFor="email">
                    Email (optional)
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-white border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    data-testid="review-email-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Rating *</label>
                  <div className="flex gap-2" data-testid="review-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleStarClick(star)}
                        className="star"
                        data-testid={`star-${star}`}
                      >
                        <Star
                          className={`w-8 h-8 transition-colors ${
                            star <= formData.rating
                              ? 'text-secondary fill-secondary'
                              : 'text-stone-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium text-primary mb-2"
                    htmlFor="review_text"
                  >
                    Your Review *
                  </label>
                  <textarea
                    id="review_text"
                    required
                    rows={5}
                    className="w-full bg-white border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Share your experience about our coffee, service, and ambience..."
                    value={formData.review_text}
                    onChange={(e) => setFormData({ ...formData, review_text: e.target.value })}
                    data-testid="review-text-input"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium text-primary mb-2"
                    htmlFor="visit_type"
                  >
                    Visit Type *
                  </label>
                  <select
                    id="visit_type"
                    required
                    className="w-full bg-white border border-stone-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    value={formData.visit_type}
                    onChange={(e) => setFormData({ ...formData, visit_type: e.target.value })}
                    data-testid="review-visit-type"
                  >
                    <option value="Dine-in">Dine-in</option>
                    <option value="Takeout">Takeout</option>
                    <option value="Drive-through">Drive-through</option>
                    <option value="Delivery">Delivery</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary-hover rounded-full px-8 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  data-testid="review-submit-button"
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;