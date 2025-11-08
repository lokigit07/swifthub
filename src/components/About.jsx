import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const About = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });

    tl.fromTo(titleRef.current, 
      { 
        y: 40, 
        opacity: 0 
      },
      { 
        y: 0, 
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }
    )
    .fromTo(textRef.current,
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
      "-=0.4"
    )
    .fromTo(cardsRef.current,
      {
        y: 30,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out"
      },
      "-=0.3"
    );

  }, []);

  const addToCardsRef = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  const stats = [
    { number: "5+", label: "Years Experience" },
    { number: "200+", label: "Projects Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="about-container">
        <div className="about-header">
          <h2 className="about-title" ref={titleRef}>
            About <span className="about-accent">Swift Support Hub</span>
          </h2>
          <p className="about-subtitle">
            Driving digital transformation with innovative solutions and unparalleled support
          </p>
        </div>
        
        <div className="about-content-grid">
          <div className="about-text-content" ref={textRef}>
            <p>
              At <span className="about-highlight">Swift Support Hub</span>, we believe in the power of technology 
              to transform businesses. With over 5 years of experience, we help businesses thrive in the 
              digital landscape through comprehensive solutions tailored to your unique needs.
            </p>
            
            <p>
              Our team of <span className="about-highlight">experienced professionals</span> combines expertise 
              in design, development, and marketing to deliver results that drive real growth. We build 
              lasting partnerships, not just products.
            </p>

            <p>
              Every project is an opportunity to create something extraordinary. We blend creativity 
              with technical excellence to deliver solutions that not only meet but exceed expectations.
            </p>
          </div>

          <div className="about-stats-grid">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="about-stat-card"
                ref={addToCardsRef}
              >
                <div className="about-stat-number">{stat.number}</div>
                <div className="about-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
          padding: 6rem 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
          position: relative;
        }

        .about-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .about-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .about-title {
          font-size: 3.2rem;
          font-weight: 800;
          color: #1a1a1a;
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }

        .about-accent {
          background: linear-gradient(135deg, #034638 0%, #2a9d8f 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 900;
        }

        .about-subtitle {
          font-size: 1.25rem;
          color: #666;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
          font-weight: 500;
        }

        .about-content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .about-text-content {
          color: #666;
          line-height: 1.7;
          font-size: 1.1rem;
        }

        .about-text-content p {
          margin-bottom: 1.5rem;
        }

        .about-highlight {
          color: #034638;
          font-weight: 700;
        }

        .about-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .about-stat-card {
          background: white;
          padding: 2rem 1.5rem;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .about-stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }

        .about-stat-number {
          font-size: 2.2rem;
          font-weight: 800;
          color: #034638;
          margin-bottom: 0.5rem;
          line-height: 1;
        }

        .about-stat-label {
          color: #666;
          font-size: 0.9rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        @media (max-width: 968px) {
          .about-content-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .about-stats-grid {
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .about-section {
            padding: 4rem 0;
          }

          .about-title {
            font-size: 2.5rem;
          }

          .about-subtitle {
            font-size: 1.1rem;
          }

          .about-stats-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .about-stat-card {
            padding: 1.5rem 1rem;
          }
        }

        @media (max-width: 480px) {
          .about-container {
            padding: 0 1rem;
          }

          .about-title {
            font-size: 2.2rem;
          }

          .about-text-content {
            font-size: 1rem;
            text-align: left;
          }
        }
      `}</style>
    </section>
  );
};

export default About;