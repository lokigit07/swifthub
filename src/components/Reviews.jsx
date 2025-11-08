import { useRef, useEffect, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Play, Pause, User } from 'lucide-react';
import { gsap } from 'gsap';

const Reviews = () => {
  const sectionRef = useRef(null);
  const reviewsContainerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollIntervalRef = useRef(null);

  const reviews = [
    {
      id: 1,
      name: "Sarah Chen",
      position: "CEO, TechNova Solutions",
      company: "TechNova",
      rating: 5,
      text: "Working with this team transformed our digital presence. Their attention to detail and innovative solutions helped us increase conversions by 45% in just three months.",
      avatar: "SC"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      position: "Marketing Director",
      company: "GlobalBrands Inc",
      rating: 5,
      text: "Exceptional service from start to finish. The strategic insights and technical expertise delivered beyond our expectations. A true partnership for growth.",
      avatar: "MR"
    },
    {
      id: 3,
      name: "Emily Watson",
      position: "Product Manager",
      company: "InnovateLabs",
      rating: 5,
      text: "The quality of work and professionalism is outstanding. They understood our vision perfectly and delivered a solution that exceeded all our benchmarks.",
      avatar: "EW"
    },
    {
      id: 4,
      name: "James Thompson",
      position: "Founder & CEO",
      company: "StartUpGrid",
      rating: 5,
      text: "Incredible results! Our user engagement increased by 60% after implementing their recommendations. Worth every penny and more.",
      avatar: "JT"
    },
    {
      id: 5,
      name: "Lisa Wang",
      position: "CTO",
      company: "DataFlow Systems",
      rating: 5,
      text: "Technical excellence combined with creative thinking. They delivered a robust, scalable solution that perfectly addresses our business needs.",
      avatar: "LW"
    },
    {
      id: 6,
      name: "Robert Kim",
      position: "Operations Director",
      company: "EnterprisePlus",
      rating: 5,
      text: "Outstanding partnership! Their team's dedication and expertise helped us streamline operations and achieve remarkable efficiency gains.",
      avatar: "RK"
    }
  ];

  useEffect(() => {
    // Section animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(".review-title", 
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
    )
    .fromTo(".review-subtitle",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
      "-=0.3"
    )
    .fromTo(".review-card",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.2)" },
      "-=0.2"
    );

    // Auto-scroll functionality
    const startAutoScroll = () => {
      scrollIntervalRef.current = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % reviews.length);
      }, 4000);
    };

    const stopAutoScroll = () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
      }
    };

    if (isPlaying) {
      startAutoScroll();
    } else {
      stopAutoScroll();
    }

    return () => stopAutoScroll();
  }, [isPlaying, reviews.length]);

  useEffect(() => {
    // Animate slide change
    if (reviewsContainerRef.current) {
      gsap.to(reviewsContainerRef.current, {
        x: `-${currentSlide * 100}%`,
        duration: 0.8,
        ease: "power2.inOut"
      });
    }
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const toggleAutoPlay = () => {
    setIsPlaying(!isPlaying);
  };

  const StarRating = ({ rating }) => {
    return (
      <div className="star-rating">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "star filled" : "star"}
            fill={i < rating ? "currentColor" : "none"}
          />
        ))}
      </div>
    );
  };

  const Avatar = ({ initials }) => {
    return (
      <div className="avatar">
        {initials}
      </div>
    );
  };

  return (
    <section id="reviews" className="reviews-section" ref={sectionRef}>
      <style jsx>{`
        .reviews-section {
          padding: 5rem 0;
          background: linear-gradient(135deg, #f8f5f0 0%, #fefbf6 100%);
          position: relative;
          overflow: hidden;
        }

        .reviews-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .reviews-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .review-title {
          font-size: 2.8rem;
          font-weight: 700;
          color: var(--tempered-black);
          margin-bottom: 1rem;
          letter-spacing: -0.01em;
        }

        .accent-text {
          background: linear-gradient(135deg, #034638 0%, #2a9d8f 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 800;
        }

        .review-subtitle {
          font-size: 1.1rem;
          color: var(--light-jade);
          max-width: 500px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* Slider Container */
        .slider-container {
          position: relative;
          margin: 0 auto;
          max-width: 900px;
          overflow: hidden;
          border-radius: 24px;
        }

        .reviews-track {
          display: flex;
          transition: transform 0.8s ease-in-out;
          will-change: transform;
        }

        .review-slide {
          flex: 0 0 100%;
          min-width: 100%;
          padding: 0 1rem;
          box-sizing: border-box;
        }

        .review-card {
          background: white;
          border-radius: 20px;
          padding: 3rem;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(3, 70, 56, 0.1);
          position: relative;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }

        .review-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.12);
        }

        .quote-icon {
          position: absolute;
          top: 2rem;
          left: 2rem;
          color: rgba(3, 70, 56, 0.1);
          transform: scale(1.5);
        }

        .review-content {
          position: relative;
          z-index: 2;
        }

        .review-text {
          font-size: 1.1rem;
          line-height: 1.7;
          color: var(--tempered-black);
          margin-bottom: 2rem;
          font-style: italic;
          font-weight: 400;
        }

        .reviewer-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #034638 0%, #2a9d8f 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 1.1rem;
          border: 3px solid rgba(3, 70, 56, 0.1);
        }

        .reviewer-details {
          flex: 1;
        }

        .reviewer-name {
          font-weight: 700;
          color: var(--tempered-black);
          margin-bottom: 0.25rem;
          font-size: 1.1rem;
        }

        .reviewer-position {
          color: var(--light-jade);
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .reviewer-company {
          color: var(--light-jade);
          font-size: 0.85rem;
          font-weight: 500;
        }

        .star-rating {
          display: flex;
          gap: 0.25rem;
        }

        .star {
          color: #ffd700;
        }

        .star.filled {
          color: #ffd700;
        }

        /* Controls */
        .slider-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          margin-top: 3rem;
        }

        .nav-button {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 2px solid rgba(3, 70, 56, 0.2);
          background: white;
          color: var(--deep-jade);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .nav-button:hover {
          background: var(--deep-jade);
          color: white;
          border-color: var(--deep-jade);
          transform: scale(1.1);
        }

        .play-pause-button {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 2px solid rgba(3, 70, 56, 0.2);
          background: white;
          color: var(--deep-jade);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .play-pause-button:hover {
          background: var(--deep-jade);
          color: white;
          border-color: var(--deep-jade);
          transform: scale(1.1);
        }

        .dots-container {
          display: flex;
          gap: 0.75rem;
          align-items: center;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(3, 70, 56, 0.2);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot.active {
          background: var(--deep-jade);
          transform: scale(1.2);
        }

        .dot:hover {
          background: var(--deep-jade);
          transform: scale(1.1);
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .reviews-section {
            padding: 4rem 0;
          }

          .reviews-container {
            padding: 0 1.5rem;
          }

          .review-title {
            font-size: 2.2rem;
          }

          .review-subtitle {
            font-size: 1rem;
          }

          .review-card {
            padding: 2rem 1.5rem;
          }

          .review-text {
            font-size: 1rem;
          }

          .slider-controls {
            gap: 1rem;
          }

          .nav-button,
          .play-pause-button {
            width: 45px;
            height: 45px;
          }
        }

        @media (max-width: 480px) {
          .reviews-section {
            padding: 3rem 0;
          }

          .reviews-container {
            padding: 0 1rem;
          }

          .review-title {
            font-size: 1.8rem;
          }

          .review-card {
            padding: 1.5rem;
          }

          .reviewer-info {
            flex-direction: column;
            text-align: center;
            gap: 0.75rem;
          }

          .slider-controls {
            flex-wrap: wrap;
            gap: 0.75rem;
          }

          .avatar {
            width: 50px;
            height: 50px;
            font-size: 1rem;
          }
        }
      `}</style>

      <div className="reviews-container">
        <div className="reviews-header">
          <h2 className="review-title">
            What Our <span className="accent-text">Clients Say</span>
          </h2>
          <p className="review-subtitle">
            Trusted by businesses worldwide. Here's what our clients have to say about their experience working with us.
          </p>
        </div>

        {/* Slider */}
        <div className="slider-container">
          <div className="reviews-track" ref={reviewsContainerRef}>
            {reviews.map((review, index) => (
              <div key={review.id} className="review-slide">
                <div className="review-card">
                  <Quote className="quote-icon" />
                  <div className="review-content">
                    <StarRating rating={review.rating} />
                    <p className="review-text">"{review.text}"</p>
                    <div className="reviewer-info">
                      <Avatar initials={review.avatar} />
                      <div className="reviewer-details">
                        <div className="reviewer-name">{review.name}</div>
                        <div className="reviewer-position">{review.position}</div>
                        <div className="reviewer-company">{review.company}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="slider-controls">
          <button className="nav-button" onClick={prevSlide}>
            <ChevronLeft size={20} />
          </button>

          <button className="play-pause-button" onClick={toggleAutoPlay}>
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>

          <div className="dots-container">
            {reviews.map((_, index) => (
              <div
                key={index}
                className={`dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>

          <button className="nav-button" onClick={nextSlide}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;