import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BarChart3, Code, Globe, ArrowRight, CheckCircle2, TrendingUp, Layers, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ServiceDetails = () => {
  const containerRef = useRef(null);
  const sectionsRef = useRef([]);

  useEffect(() => {
    sectionsRef.current.forEach((section, index) => {
      if (!section) return;
      
      const content = section.querySelector('.detail-content');
      const image = section.querySelector('.detail-image-container');
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(content,
        { x: index % 2 === 0 ? -50 : 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      )
      .fromTo(image,
        { x: index % 2 === 0 ? 50 : -50, opacity: 0, scale: 0.9 },
        { x: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      );
    });
  }, []);

  const details = [
    {
      id: "consultancy-detail",
      title: "Business Consultancy",
      subtitle: "Strategic Guidance for Growth",
      description: "Our business consultancy services are designed to help you navigate complex challenges and seize new opportunities. We analyze your current operations, identify gaps, and develop actionable strategies to drive efficiency and profitability.",
      features: [
        "Market Entry Strategy & Feasibility Studies",
        "Operational Efficiency & Process Optimization",
        "Financial Planning & Risk Management",
        "Organizational Structure & Leadership Development"
      ],
      icon: <BarChart3 size={32} />,
      color: "var(--deep-jade)",
      gradient: "linear-gradient(135deg, #034638 0%, #1B5A4C 100%)"
    },
    {
      id: "development-detail",
      title: "Software Development",
      subtitle: "Engineering Digital Excellence",
      description: "We build robust, scalable, and secure software solutions tailored to your unique business needs. From custom web applications to enterprise-grade systems, our engineering team adheres to the highest standards of code quality and performance.",
      features: [
        "Custom Web & Mobile Application Development",
        "API Integration & Microservices Architecture",
        "Cloud Migration & DevOps Solutions",
        "Legacy System Modernization & Maintenance"
      ],
      icon: <Code size={32} />,
      color: "#2a9d8f",
      gradient: "linear-gradient(135deg, #2a9d8f 0%, #034638 100%)"
    },
    {
      id: "marketing-detail",
      title: "Digital Marketing",
      subtitle: "Amplifying Your Brand Presence",
      description: "In a crowded digital landscape, we help your brand stand out. Our data-driven marketing strategies are focused on delivering measurable ROI, increasing brand awareness, and converting leads into loyal customers.",
      features: [
        "Search Engine Optimization (SEO) & SEM",
        "Social Media Management & Content Strategy",
        "Pay-Per-Click (PPC) Advertising Campaigns",
        "Data Analytics & Performance Tracking"
      ],
      icon: <Globe size={32} />,
      color: "#e9c46a",
      gradient: "linear-gradient(135deg, #e9c46a 0%, #f4a261 100%)"
    }
  ];

  return (
    <section className="service-details-section" ref={containerRef}>
      <div className="container">
        {details.map((service, index) => (
          <div 
            key={index}
            id={service.id}
            ref={el => sectionsRef.current[index] = el}
            className={`detail-row ${index % 2 !== 0 ? 'reverse' : ''}`}
          >
            <div className="detail-content">
              <div className="detail-icon" style={{ background: service.gradient }}>
                {service.icon}
              </div>
              <h3 className="detail-title">{service.title}</h3>
              <p className="detail-subtitle">{service.subtitle}</p>
              <p className="detail-description">{service.description}</p>
              
              <ul className="detail-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="feature-item">
                    <CheckCircle2 size={20} color={service.color === '#e9c46a' ? '#f4a261' : 'var(--deep-jade)'} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-image-container">
              <div className="detail-card" style={{ borderTop: `4px solid ${service.color === '#e9c46a' ? '#f4a261' : 'var(--deep-jade)'}` }}>
                <div className="card-header" style={{ background: service.gradient }}>
                  <TrendingUp size={48} color="white" opacity={0.2} />
                  <div className="card-overlay" />
                </div>
                <div className="card-body">
                  <div className="stat-row">
                    <Layers size={24} className="stat-icon" />
                    <div>
                      <span className="stat-value">Scale</span>
                      <span className="stat-label">Built for Growth</span>
                    </div>
                  </div>
                  <div className="stat-row">
                    <Users size={24} className="stat-icon" />
                    <div>
                      <span className="stat-value">Expert</span>
                      <span className="stat-label">Dedicated Team</span>
                    </div>
                  </div>
                  <div className="stat-row">
                    <ArrowRight size={24} className="stat-icon" />
                    <div>
                      <span className="stat-value">Result</span>
                      <span className="stat-label">Data Driven</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="blob-bg" style={{ background: service.gradient }} />
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .service-details-section {
          padding: 6rem 0;
          background: #fff;
          overflow: hidden;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .detail-row {
          display: flex;
          align-items: center;
          gap: 6rem;
          margin-bottom: 8rem;
        }

        .detail-row:last-child {
          margin-bottom: 0;
        }

        .detail-row.reverse {
          flex-direction: row-reverse;
        }

        .detail-content {
          flex: 1;
        }

        .detail-icon {
          width: 60px;
          height: 60px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          margin-bottom: 1.5rem;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        .detail-title {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          color: var(--tempered-black);
        }

        .detail-subtitle {
          font-size: 1.2rem;
          color: var(--light-jade);
          margin-bottom: 1.5rem;
          font-weight: 600;
        }

        .detail-description {
          color: #666;
          line-height: 1.8;
          margin-bottom: 2rem;
          font-size: 1.05rem;
        }

        .detail-features {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--tempered-black);
          font-weight: 500;
        }

        .detail-image-container {
          flex: 1;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .detail-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.1);
          width: 100%;
          max-width: 400px;
          overflow: hidden;
          position: relative;
          z-index: 2;
        }

        .card-header {
          height: 150px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .card-body {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .stat-row {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .stat-icon {
          color: #ccc;
        }

        .stat-value {
          display: block;
          font-weight: 700;
          color: var(--tempered-black);
          font-size: 1.1rem;
        }

        .stat-label {
          font-size: 0.85rem;
          color: #888;
        }

        .blob-bg {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.2;
          z-index: 1;
        }

        @media (max-width: 968px) {
          .detail-row, .detail-row.reverse {
            flex-direction: column;
            gap: 4rem;
            margin-bottom: 6rem;
            text-align: center;
          }

          .detail-content {
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .detail-features {
            align-items: flex-start;
          }

          .detail-image-container {
            width: 100%;
          }
        }
        
        @media (max-width: 480px) {
           .container { padding: 0 1.5rem; }
           .detail-title { font-size: 2rem; }
           .feature-item { font-size: 0.95rem; }
        }
      `}</style>
    </section>
  );
};

export default ServiceDetails;
