import { useRef, useEffect, useState } from 'react';
import { ChevronDown, Smartphone, Globe, Code, BarChart3, Palette, Zap } from 'lucide-react';
import { gsap } from 'gsap';

const Services = () => {
  const [activeService, setActiveService] = useState(null);
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);
  const contentRefs = useRef([]);
  const stripsRef = useRef([]);
  const headingRef = useRef(null);

  const services = [
    {
      id: "consultancy",
      number: "01",
      title: "Business Consultancy",
      icon: <BarChart3 size={20} />,
      description: "Strategic planning and consulting to help your business grow and achieve its goals.",
      features: ["Business Planning", "Market Analysis", "Growth Strategy", "Competitive Analysis", "Metrics"],
    },
    {
      id: "development",
      number: "02",
      title: "Software Development",
      icon: <Code size={20} />,
      description: "Building responsive, high-performance websites and web applications using modern technologies.",
      features: ["Custom Software", "Web Apps", "API Integration", "System Architecture", "Cloud Solutions"],
    },
    {
      id: "marketing",
      number: "03",
      title: "Digital Marketing",
      icon: <Globe size={20} />,
      description: "Data-driven digital marketing strategies to grow your online presence and drive conversions.",
      features: ["SEO Optimization", "Social Media", "PPC Campaigns", "Content Strategy", "Analytics"],
    },
    {
      id: "callcenter",
      number: "04",
      title: "Call Center Services",
      icon: <Smartphone size={20} />,
      description: "Professional inbound and outbound call center services to support your customer needs.",
      features: ["Customer Support", "Telemarketing", "Technical Support", "Multilingual Agents", "24/7 Coverage"],
    },
    {
      number: "05",
      title: "Application Design",
      icon: <Palette size={20} />,
      description: "Creating intuitive and beautiful mobile and web applications that provide exceptional user experiences.",
      features: ["UI/UX Design", "Prototyping", "Wireframing", "User Research", "Visual Design"],
    },
    {
      number: "06",
      title: "Business Strategy",
      icon: <Zap size={20} />,
      description: "Comprehensive business strategy solutions to drive innovation and operational excellence.",
      features: ["Process Optimization", "Change Management", "Risk Assessment", "Performance Management", "Scalability"],
    }
  ];

  useEffect(() => {
    // Enhanced bending strips animation
    stripsRef.current.forEach((strip, index) => {
      if (strip) {
        gsap.to(strip, {
          x: "+=200",
          duration: 25 + index * 4,
          repeat: -1,
          ease: "linear",
          modifiers: {
            x: (x) => {
              const xNum = parseFloat(x);
              return (xNum % 600) + "px";
            }
          }
        });
      }
    });

    // Enhanced heading animation
    const headingWords = headingRef.current?.querySelectorAll('.heading-word') || [];
    gsap.fromTo(headingWords,
      {
        y: 50,
        opacity: 0,
        rotationX: -15
      },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Animate accent dot with glow effect
    gsap.fromTo(".accent-dot",
      { 
        scale: 0,
        opacity: 0 
      },
      { 
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.8)",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Subtitle animation
    gsap.fromTo(".section-subtitle",
      { 
        y: 30, 
        opacity: 0 
      },
      { 
        y: 0, 
        opacity: 1,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Animate service items with enhanced entrance
    itemsRef.current.forEach((item, index) => {
      if (item) {
        gsap.fromTo(item,
          {
            y: 40,
            opacity: 0,
            scale: 0.95
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: index * 0.08,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });

  }, []);

  const handleServiceClick = (index) => {
    if (activeService === index) {
      // Smooth close animation
      const content = contentRefs.current[index];
      const features = content.querySelectorAll('.feature-tag');
      
      gsap.to(features, {
        y: 10,
        opacity: 0,
        duration: 0.2,
        stagger: 0.05,
        ease: "power2.in"
      });

      gsap.to(content, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.inOut",
        delay: 0.1,
        onComplete: () => {
          setActiveService(null);
        }
      });

    } else {
      // Close previously open service
      if (activeService !== null) {
        const prevContent = contentRefs.current[activeService];
        const prevFeatures = prevContent.querySelectorAll('.feature-tag');
        
        gsap.to(prevFeatures, {
          y: 10,
          opacity: 0,
          duration: 0.2,
          stagger: 0.05,
          ease: "power2.in"
        });

        gsap.to(prevContent, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut",
          delay: 0.1
        });
      }

      // Open new service with smooth animation
      setActiveService(index);
      
      setTimeout(() => {
        const content = contentRefs.current[index];
        if (content) {
          const contentHeight = content.scrollHeight;

          gsap.fromTo(content,
            { 
              height: 0,
              opacity: 0
            },
            { 
              height: contentHeight,
              opacity: 1,
              duration: 0.4,
              ease: "power2.out",
              onComplete: () => {
                // Animate features in after content opens
                const features = content.querySelectorAll('.feature-tag');
                gsap.fromTo(features,
                  {
                    y: 20,
                    opacity: 0,
                    scale: 0.8
                  },
                  {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.3,
                    stagger: 0.08,
                    ease: "back.out(1.5)"
                  }
                );
              }
            }
          );
        }
      }, 10);
    }
  };

  const headingWords = ["Expert Services", "We Provide"];

  return (
    <section id="services" className="section" ref={sectionRef}>
      <style jsx>{`
        .section {
          padding: 6rem 0;
          background: linear-gradient(135deg, #fefbf6 0%, #f8f5f0 100%);
          position: relative;
          overflow: hidden;
        }

        /* Enhanced Bending Strips Background */
        .strips-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          opacity: 0.6;
        }

        .bending-strip {
          position: absolute;
          height: 3px;
          background: linear-gradient(
            90deg,
            transparent,
            var(--deep-jade),
            #2a9d8f,
            var(--light-jade),
            var(--deep-jade),
            transparent
          );
          border-radius: 2px;
          opacity: 0.8;
          filter: blur(0.8px);
          box-shadow: 0 0 20px rgba(42, 157, 143, 0.3);
        }

        .strip-1 {
          top: 10%;
          width: 600px;
          transform: rotate(-12deg);
          background: linear-gradient(
            90deg,
            transparent,
            #034638,
            #2a9d8f,
            #034638,
            transparent
          );
          animation: glow-pulse 4s ease-in-out infinite;
        }

        .strip-2 {
          top: 25%;
          width: 700px;
          transform: rotate(8deg);
          background: linear-gradient(
            90deg,
            transparent,
            #2a9d8f,
            #034638,
            #2a9d8f,
            transparent
          );
          animation: glow-pulse 5s ease-in-out infinite 1s;
        }

        .strip-3 {
          top: 45%;
          width: 550px;
          transform: rotate(-5deg);
          background: linear-gradient(
            90deg,
            transparent,
            #034638,
            #2a9d8f,
            #034638,
            transparent
          );
          animation: glow-pulse 6s ease-in-out infinite 0.5s;
        }

        .strip-4 {
          top: 65%;
          width: 650px;
          transform: rotate(15deg);
          background: linear-gradient(
            90deg,
            transparent,
            #2a9d8f,
            #034638,
            #2a9d8f,
            transparent
          );
          animation: glow-pulse 4.5s ease-in-out infinite 1.5s;
        }

        .strip-5 {
          top: 20%;
          right: 0;
          width: 500px;
          transform: rotate(3deg);
          background: linear-gradient(
            90deg,
            transparent,
            #034638,
            #2a9d8f,
            #034638,
            transparent
          );
          animation: glow-pulse 5.5s ease-in-out infinite 0.8s;
        }

        .strip-6 {
          top: 60%;
          right: 0;
          width: 750px;
          transform: rotate(-10deg);
          background: linear-gradient(
            90deg,
            transparent,
            #2a9d8f,
            #034638,
            #2a9d8f,
            transparent
          );
          animation: glow-pulse 6.5s ease-in-out infinite 1.2s;
        }

        /* Floating particles */
        .particles {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: var(--deep-jade);
          border-radius: 50%;
          opacity: 0.3;
          animation: float 20s infinite linear;
        }

        @keyframes float {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.4;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes glow-pulse {
          0%, 100% {
            opacity: 0.6;
            box-shadow: 0 0 20px rgba(42, 157, 143, 0.3);
          }
          50% {
            opacity: 0.9;
            box-shadow: 0 0 30px rgba(42, 157, 143, 0.5);
          }
        }

        .container {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 2rem;
          position: relative;
          z-index: 2;
        }

        .section-header {
          text-align: center;
          margin-bottom: 5rem;
          position: relative;
        }

        .section-title {
          font-size: 3rem;
          font-weight: 800;
          color: var(--tempered-black);
          line-height: 1.1;
          margin-bottom: 1.5rem;
          letter-spacing: -0.02em;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .heading-word {
          display: inline-block;
          margin-right: 0.5rem;
        }

        .accent-text {
          background: linear-gradient(
            135deg,
            #034638 0%,
            #2a9d8f 50%,
            #034638 100%
          );
          background-size: 200% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 900;
          position: relative;
          animation: shine 3s ease-in-out infinite;
        }

        @keyframes shine {
          0%, 100% {
            background-position: -200% 0%;
          }
          50% {
            background-position: 200% 0%;
          }
        }

        .accent-dot {
          width: 12px;
          height: 12px;
          background: linear-gradient(135deg, #034638, #2a9d8f);
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 20px rgba(42, 157, 143, 0.5);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 20px rgba(42, 157, 143, 0.5);
          }
          50% {
            transform: scale(1.1);
            box-shadow: 0 0 30px rgba(42, 157, 143, 0.8);
          }
        }

        .section-subtitle {
          font-size: 1.2rem;
          color: var(--light-jade);
          line-height: 1.6;
          max-width: 500px;
          margin: 0 auto;
          font-weight: 400;
          position: relative;
        }

        .services-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .service-item {
          background: white;
          border: 1px solid rgba(3, 70, 56, 0.1);
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          position: relative;
          backdrop-filter: blur(10px);
        }

        .service-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--deep-jade) 0%, #2a9d8f 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 1;
        }

        .service-item.active::before {
          opacity: 1;
        }

        .service-item:hover {
          border-color: rgba(3, 70, 56, 0.2);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          transform: translateY(-2px);
        }

        .service-item.active {
          border-color: var(--deep-jade);
          box-shadow: 0 12px 40px rgba(3, 70, 56, 0.15);
          transform: translateY(-5px);
        }

        .service-item {
          /* ... existing styles ... */
          scroll-margin-top: 120px; /* Specific for service items */
        }

        .service-header {
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          z-index: 2;
        }

        .service-number {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--deep-jade);
          min-width: 35px;
          transition: all 0.3s ease;
          background: rgba(3, 70, 56, 0.08);
          padding: 0.5rem 0.7rem;
          border-radius: 10px;
          text-align: center;
          border: 1px solid rgba(3, 70, 56, 0.1);
        }

        .service-item.active .service-number {
          color: white;
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .service-title-content {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex: 1;
        }

        .service-icon {
          color: var(--deep-jade);
          transition: all 0.3s ease;
          background: rgba(3, 70, 56, 0.05);
          padding: 8px;
          border-radius: 10px;
        }

        .service-item.active .service-icon {
          color: white;
          background: rgba(255, 255, 255, 0.15);
        }

        .service-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--tempered-black);
          margin: 0;
          transition: all 0.3s ease;
          letter-spacing: -0.01em;
        }

        .service-item.active .service-title {
          color: white;
        }

        .service-arrow {
          color: var(--light-jade);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          transform: rotate(0deg);
        }

        .service-item.active .service-arrow {
          color: white;
          transform: rotate(180deg);
        }

        .service-content {
          height: 0;
          overflow: hidden;
          opacity: 0;
          position: relative;
          z-index: 2;
        }

        .service-content-inner {
          padding: 0 2rem 2rem;
        }

        .service-description {
          color: var(--light-jade);
          line-height: 1.7;
          margin-bottom: 1.5rem;
          font-size: 1rem;
          font-weight: 400;
        }

        .service-item.active .service-description {
          color: rgba(255, 255, 255, 0.9);
        }

        .service-features {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .feature-tag {
          background: rgba(3, 70, 56, 0.08);
          color: var(--deep-jade);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          border: 1px solid rgba(3, 70, 56, 0.15);
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .service-item.active .feature-tag {
          background: rgba(255, 255, 255, 0.15);
          color: white;
          border-color: rgba(255, 255, 255, 0.3);
        }

        .feature-tag:hover {
          background: rgba(3, 70, 56, 0.15);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(3, 70, 56, 0.2);
        }

        .service-item.active .feature-tag:hover {
          background: rgba(255, 255, 255, 0.25);
          box-shadow: 0 4px 12px rgba(255, 255, 255, 0.2);
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .section {
            padding: 4rem 0;
          }

          .container {
            padding: 0 1.5rem;
          }

          .section-title {
            font-size: 2.2rem;
            gap: 0.5rem;
          }

          .section-subtitle {
            font-size: 1.1rem;
          }

          .service-header {
            padding: 1.25rem 1.5rem;
            gap: 0.75rem;
          }

          .service-content-inner {
            padding: 0 1.5rem 1.5rem;
          }

          .service-title {
            font-size: 1.1rem;
          }

          .bending-strip {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .section {
            padding: 3rem 0;
          }

          .container {
            padding: 0 1rem;
          }

          .section-title {
            font-size: 1.8rem;
            flex-direction: column;
            gap: 0.25rem;
          }

          .service-header {
            padding: 1rem 1.25rem;
          }

          .service-content-inner {
            padding: 0 1.25rem 1.25rem;
          }

          .feature-tag {
            font-size: 0.8rem;
            padding: 0.4rem 0.8rem;
          }
        }
      `}</style>

      {/* Enhanced Bending Strips Background */}
      <div className="strips-container">
        <div ref={el => stripsRef.current[0] = el} className="bending-strip strip-1"></div>
        <div ref={el => stripsRef.current[1] = el} className="bending-strip strip-2"></div>
        <div ref={el => stripsRef.current[2] = el} className="bending-strip strip-3"></div>
        <div ref={el => stripsRef.current[3] = el} className="bending-strip strip-4"></div>
        <div ref={el => stripsRef.current[4] = el} className="bending-strip strip-5"></div>
        <div ref={el => stripsRef.current[5] = el} className="bending-strip strip-6"></div>
      </div>

      {/* Floating Particles */}
      <div className="particles">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${15 + Math.random() * 20}s`
            }}
          />
        ))}
      </div>

      <div className="container">
        <div className="section-header" ref={headingRef}>
          <h2 className="section-title">
            {headingWords.map((word, index) => (
              <span key={index} className="heading-word">
                {index === 1 ? (
                  <span className="accent-text">{word}</span>
                ) : (
                  word
                )}
              </span>
            ))}
            <span className="accent-dot"></span>
          </h2>
          <p className="section-subtitle">
            Comprehensive solutions tailored to drive your business growth and innovation forward.
          </p>
        </div>

        <div className="services-list">
          {services.map((service, index) => (
            <div
              key={index}
              ref={el => itemsRef.current[index] = el}
              className={`service-item ${activeService === index ? 'active' : ''}`}
              id={service.id}
            >
              <div
                className="service-header"
                onClick={() => handleServiceClick(index)}
              >
                <div className="service-number">{service.number}</div>
                <div className="service-title-content">
                  <div className="service-icon">
                    {service.icon}
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                </div>
                <ChevronDown size={18} className="service-arrow" />
              </div>

              <div 
                ref={el => contentRefs.current[index] = el}
                className="service-content"
              >
                <div className="service-content-inner">
                  <p className="service-description">{service.description}</p>
                  <div className="service-features">
                    {service.features.map((feature, featureIndex) => (
                      <span key={featureIndex} className="feature-tag">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;