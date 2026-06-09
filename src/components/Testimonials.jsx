import { useState, useEffect } from 'react';
import '../styles/Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Rahul Sharma',
      stars: 5,
      review: 'Best study space in Abu Road! Individual cabins with charging points are perfect. I cleared my RPSC exam after studying here for 6 months!',
      verified: true,
    },
    {
      id: 2,
      name: 'Priya Meena',
      stars: 5,
      review: 'Very peaceful environment. The free competition counselling helped me choose the right exam. Highly recommended for serious students.',
      verified: true,
    },
    {
      id: 3,
      name: 'Deepak Patel',
      stars: 5,
      review: 'Clean washrooms, RO water, newspapers daily — everything is taken care of. I can focus 100% on my studies here.',
      verified: true,
    },
    {
      id: 4,
      name: 'Anjali Kumari',
      stars: 4,
      review: 'Great atmosphere and cooperative staff. Flexible shift timings work perfectly with my college schedule.',
      verified: true,
    },
    {
      id: 5,
      name: 'Mohit Verma',
      stars: 5,
      review: 'Individual cabin gives you a sense of your own private study room. Nothing compares to Shree Ram Library in Abu Road.',
      verified: true,
    },
    {
      id: 6,
      name: 'Sunita Rajput',
      stars: 5,
      review: 'Safe, secure and silent. As a girl student I feel very comfortable — separate washrooms, CCTV everywhere, decent environment.',
      verified: true,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  // Handle responsive itemsPerPage
  useEffect(() => {
    const calculateItems = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth < 600) {
          setItemsPerPage(1);
        } else if (window.innerWidth < 900) {
          setItemsPerPage(2);
        } else {
          setItemsPerPage(3);
        }
      }
    };

    calculateItems();
    window.addEventListener('resize', calculateItems);
    return () => window.removeEventListener('resize', calculateItems);
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (testimonials.length - itemsPerPage + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, [isHovered, itemsPerPage, testimonials.length]);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const offset = 78 + 10;
      const top = window.scrollY + contactEl.getBoundingClientRect().top - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, testimonials.length - itemsPerPage));
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerPage);

  // Get initials for avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <section className="testimonials-section" id="testimonials" aria-label="Testimonials">
      <div className="container">
        {/* Section Header */}
        <div className="testimonials-header reveal">
          <div className="eyebrow">Testimonials</div>
          <h2>What Our Members Say</h2>
          <p className="testimonials-subtext">
            Rated 4.7 ★ by 52 students on JustDial. Here's what they have to say.
          </p>
        </div>

        {/* Rating Banner */}
        <div className="rating-banner reveal">
          <div className="rating-number">4.7</div>
          <div className="rating-stars">★★★★★</div>
          <div className="rating-meta">52 Ratings · JustDial Verified</div>
        </div>

        {/* Testimonials Carousel */}
        <div
          className="testimonials-carousel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <button
            className="carousel-arrow prev"
            onClick={handlePrev}
            aria-label="Previous testimonials"
            disabled={currentIndex === 0}
            type="button"
          >
            ‹
          </button>

          <div className="testimonials-grid">
            {visibleTestimonials.map((testimonial, idx) => (
              <div key={testimonial.id} className="testimonial-card reveal">
                <div className="quote-icon">❝</div>
                <p className="review">{testimonial.review}</p>
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < testimonial.stars ? 'filled' : 'empty'}>
                      ★
                    </span>
                  ))}
                </div>
                <div className="testimonial-footer">
                  <div className={`avatar variant-${(currentIndex + idx) % 6}`}>
                    {getInitials(testimonial.name)}
                  </div>
                  <div>
                    <div className="name">{testimonial.name}</div>
                    {testimonial.verified && <div className="verified-badge">✓ Verified Member</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            className="carousel-arrow next"
            onClick={handleNext}
            aria-label="Next testimonials"
            disabled={currentIndex >= testimonials.length - itemsPerPage}
            type="button"
          >
            ›
          </button>
        </div>

        {/* Dot indicators */}
        <div className="carousel-dots">
          {[...Array(Math.ceil(testimonials.length - itemsPerPage + 1))].map((_, i) => (
            <button
              key={i}
              className={`dot ${i === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="testimonials-cta reveal">
          <p className="cta-text">Join 52+ students who trust Shree Ram Library for their success.</p>
          <button className="btn primary" onClick={scrollToContact}>
            Enquire Now
          </button>
          <p className="cta-caption">⭐ 4.7 rated on JustDial · Abu Road's most trusted study space</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;