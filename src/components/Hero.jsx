import { useRef, useEffect } from 'react';
import { ArrowRight, Users, TrendingUp, Award, Zap, Target, Shield } from 'lucide-react';
import { gsap } from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const ctaRef = useRef(null);
  const featuresRef = useRef([]);
  const statsRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    const titleWords = titleRef.current?.querySelectorAll('.hero-title-word') || [];
    tl.fromTo(titleWords,
      {
        y: 60,
        opacity: 0,
        rotationX: -20
      },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out"
      }
    )
    .fromTo(".hero-description",
      {
        y: 30,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      },
      "-=0.3"
    )
    .fromTo(featuresRef.current,
      {
        x: -30,
        opacity: 0
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out"
      },
      "-=0.2"
    )
    .fromTo(ctaRef.current,
      {
        y: 25,
        opacity: 0,
        scale: 0.95
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: "back.out(1.4)"
      },
      "-=0.2"
    )
    .fromTo(statsRef.current?.children,
      {
        y: 20,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.1,
        ease: "power2.out"
      },
      "-=0.2"
    );

    // Shine effect animation for accent text
    gsap.to(".hero-accent-text", {
      backgroundPosition: '200% 0%',
      duration: 3,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true
    });

  }, []);

  const features = [
    { icon: <Zap size={18} />, text: "Business Consultancy" },
    { icon: <Target size={18} />, text: "Software Development" },
    { icon: <TrendingUp size={18} />, text: "Digital Marketing" },
    { icon: <Shield size={18} />, text: "24/7 Support" }
  ];

  const stats = [
    { icon: <Users size={20} />, number: "200+", label: "Happy Clients" },
    { icon: <TrendingUp size={20} />, number: "99%", label: "Success Rate" },
    { icon: <Award size={20} />, number: "200+", label: "Projects Done" }
  ];

  const titleWords = ["Elevate", "Your", "Business", "With", "Smart", "Solutions"];

  return (
    <section id="home" className="hero-section" ref={heroRef}>
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-main-title" ref={titleRef}>
            {titleWords.map((word, index) => (
              <span key={index} className="hero-title-word">
                {index === 2 || index === 5 ? (
                  <span className="hero-accent-text">{word}</span>
                ) : (
                  word
                )}
                {index < titleWords.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>

          <p className="hero-description">
            We deliver cutting-edge digital solutions that drive business growth. From strategic consultancy 
            to full-stack development and marketing - your success is our mission.
          </p>

          {/* CTA Button moved up for mobile */}
          <div ref={ctaRef} className="hero-cta-wrapper">
            <a href="#services" className="hero-cta-button">
              Start Your Journey <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero-features-grid">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="hero-feature-item"
                ref={el => featuresRef.current[index] = el}
              >
                <div className="hero-feature-icon">
                  {feature.icon}
                </div>
                <span>{feature.text}</span>
              </div>
            ))}
          </div>

          <div className="hero-stats-container" ref={statsRef}>
            {stats.map((stat, index) => (
              <div key={index} className="hero-stat-item">
                <div className="hero-stat-icon">
                  {stat.icon}
                </div>
                <div className="hero-stat-content">
                  <div className="hero-stat-number">{stat.number}</div>
                  <div className="hero-stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-image-section">
          <div className="hero-image-container">
            <img 
              src="/images/hero.png" 
              alt="Business Solutions"
              className="hero-main-image"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
              }}
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #fefbf6 0%, #f8f5f0 100%);
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          padding: 100px 0 60px;
        }

        .hero-container {
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 3rem;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 5rem;
          align-items: center;
        }

        .hero-content {
          position: relative;
          padding-top: 2rem;
        }

        .hero-main-title {
          font-size: 3.8rem;
          font-weight: 800;
          margin-bottom: 2rem;
          color: #1a1a1a;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .hero-title-word {
          display: inline-block;
          margin-right: 0.35rem;
        }

        .hero-accent-text {
          background: linear-gradient(
            135deg,
            #034638 0%,
            #2a9d8f 25%,
            #034638 50%,
            #2a9d8f 75%,
            #034638 100%
          );
          background-size: 200% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 900;
          position: relative;
          display: inline-block;
        }

        .hero-accent-text::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, #2a9d8f, transparent);
          opacity: 0.7;
        }

        .hero-description {
          font-size: 1.25rem;
          color: #666;
          margin-bottom: 3rem;
          line-height: 1.7;
          max-width: 520px;
          font-weight: 500;
        }

        .hero-cta-wrapper {
          margin-bottom: 3rem;
          display: none; /* Hidden on desktop, shown on mobile */
        }

        .hero-features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.2rem;
          margin-bottom: 3rem;
        }

        .hero-feature-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.2rem;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 14px;
          border: 1px solid rgba(3, 70, 56, 0.1);
          font-weight: 600;
          color: #1a1a1a;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }

        .hero-feature-item:hover {
          transform: translateY(-3px);
          border-color: rgba(3, 70, 56, 0.2);
          box-shadow: 0 8px 25px rgba(3, 70, 56, 0.15);
        }

        .hero-feature-icon {
          color: #034638;
          background: rgba(3, 70, 56, 0.1);
          padding: 7px;
          border-radius: 10px;
          display: flex;
          transition: all 0.3s ease;
        }

        .hero-feature-item:hover .hero-feature-icon {
          background: rgba(3, 70, 56, 0.15);
          transform: scale(1.1);
        }

        .hero-cta-button {
          background: linear-gradient(135deg, #034638 0%, #2a9d8f 100%);
          color: white;
          padding: 1.2rem 3rem;
          border: none;
          border-radius: 14px;
          font-family: 'Montserrat', sans-serif;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          box-shadow: 0 10px 30px rgba(3, 70, 56, 0.3);
          position: relative;
          overflow: hidden;
        }

        .hero-cta-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.7s ease;
        }

        .hero-cta-button:hover::before {
          left: 100%;
        }

        .hero-cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(3, 70, 56, 0.4);
        }

        .hero-stats-container {
          display: flex;
          gap: 3rem;
          margin-top: 3rem;
          padding-top: 3rem;
          border-top: 1px solid rgba(3, 70, 56, 0.1);
        }

        .hero-stat-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .hero-stat-icon {
          color: #034638;
          background: rgba(3, 70, 56, 0.1);
          padding: 10px;
          border-radius: 12px;
          display: flex;
          transition: all 0.3s ease;
        }

        .hero-stat-item:hover .hero-stat-icon {
          background: rgba(3, 70, 56, 0.15);
          transform: scale(1.1);
        }

        .hero-stat-content {
          display: flex;
          flex-direction: column;
        }

        .hero-stat-number {
          font-size: 1.5rem;
          font-weight: 800;
          color: #034638;
          line-height: 1;
          margin-bottom: 0.3rem;
        }

        .hero-stat-label {
          font-size: 0.9rem;
          color: #666;
          font-weight: 600;
        }

        .hero-image-section {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero-image-container {
          position: relative;
          max-width: 520px;
          width: 100%;
        }

        .hero-main-image {
          width: 100%;
          height: auto;
          border-radius: 24px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
          border: 1px solid rgba(3, 70, 56, 0.15);
          transition: transform 0.3s ease;
        }

        .hero-main-image:hover {
          transform: translateY(-5px);
        }

        /* Mobile Styles */
        @media (max-width: 968px) {
          .hero-section {
            padding: 90px 0 40px;
          }

          .hero-container {
            grid-template-columns: 1fr;
            gap: 3.5rem;
            text-align: center;
            padding: 0 2rem;
          }

          .hero-content {
            padding-top: 0;
          }

          .hero-main-title {
            font-size: 3rem;
            margin-bottom: 1.5rem;
          }

          .hero-description {
            font-size: 1.15rem;
            margin-left: auto;
            margin-right: auto;
            margin-bottom: 2.5rem;
          }

          /* Show CTA button after description on mobile */
          .hero-cta-wrapper {
            display: block;
            margin-bottom: 2.5rem;
          }

          .hero-features-grid {
            grid-template-columns: 1fr;
            max-width: 400px;
            margin-left: auto;
            margin-right: auto;
            margin-bottom: 2.5rem;
          }

          .hero-stats-container {
            justify-content: center;
          }

          .hero-image-section {
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: 80px 0 30px;
            min-height: 90vh;
          }

          .hero-container {
            padding: 0 1.5rem;
          }

          .hero-main-title {
            font-size: 2.6rem;
          }

          .hero-description {
            font-size: 1.1rem;
          }

          .hero-stats-container {
            flex-direction: column;
            gap: 1.5rem;
            align-items: center;
            margin-top: 2.5rem;
            padding-top: 2.5rem;
          }

          .hero-stat-item {
            justify-content: center;
          }

          .hero-cta-button {
            padding: 1.1rem 2.5rem;
            font-size: 1.05rem;
            width: 100%;
            max-width: 280px;
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .hero-container {
            padding: 0 1rem;
            gap: 2.5rem;
          }

          .hero-main-title {
            font-size: 2.3rem;
          }

          .hero-description {
            font-size: 1.05rem;
            margin-bottom: 2rem;
          }

          .hero-feature-item {
            padding: 0.9rem;
            font-size: 0.9rem;
          }

          .hero-cta-wrapper {
            margin-bottom: 2rem;
          }

          .hero-cta-button {
            padding: 1rem 2rem;
            font-size: 1rem;
          }

          .hero-stats-container {
            margin-top: 2rem;
            padding-top: 2rem;
          }
        }

        @media (min-width: 969px) {
          .hero-cta-wrapper {
            display: none; /* Hide duplicate CTA on desktop */
          }
          
          .hero-features-grid {
            margin-bottom: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;