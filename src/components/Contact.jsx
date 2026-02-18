import { MapPin, Phone, Mail, Send, Building, Map, Target, Clock } from 'lucide-react';
import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const Contact = () => {
  const sectionRef = useRef(null);
  const contactItemsRef = useRef([]);
  const addressItemsRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });

    contactItemsRef.current.forEach((item, index) => {
      if (item) {
        tl.fromTo(item,
          {
            x: -40,
            opacity: 0
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out"
          },
          index * 0.1
        );
      }
    });

    addressItemsRef.current.forEach((item, index) => {
      if (item) {
        tl.fromTo(item,
          {
            y: 25,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: "power2.out"
          },
          contactItemsRef.current.length * 0.1 + index * 0.05
        );
      }
    });

  }, []);

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="contact-title">
            Get In <span className="contact-accent">Touch</span>
          </h2>
          <p className="contact-subtitle">
            Ready to transform your business? Contact us today and let's create something amazing together.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div 
              ref={el => contactItemsRef.current[0] = el}
              className="contact-item"
            >
              <div className="contact-icon">
                <MapPin size={24} />
              </div>
              <div className="contact-details">
                <h4>Office Address</h4>
                <p>Swift Support Hub LLC<br />SHK HAMAD BIN MAJED AL QASSIMI, Al Khabeesi, Dubai</p>
              </div>
            </div>

            <div 
              ref={el => contactItemsRef.current[1] = el}
              className="contact-item"
            >
              <div className="contact-icon">
                <Phone size={24} />
              </div>
              <div className="contact-details">
                <h4>Phone Number</h4>
                <p>+971 56 930 2412<br />Available 24/7</p>
              </div>
            </div>

            <div 
              ref={el => contactItemsRef.current[2] = el}
              className="contact-item"
            >
              <div className="contact-icon">
                <Mail size={24} />
              </div>
              <div className="contact-details">
                <h4>Email Address</h4>
                <p>shiftsupporthub541@gmail.com<br />Quick response guaranteed</p>
              </div>
            </div>

            <a href="mailto:shiftsupporthub541@gmail.com" className="contact-cta-button">
              <Send size={18} />
              Send Message
            </a>
          </div>

          <div className="address-card">
            <div className="address-header">
              <div className="address-icon">
                <Building size={24} />
              </div>
              <h3 className="address-title">Property Details</h3>
            </div>

            <div className="address-grid">
              <div ref={el => addressItemsRef.current[0] = el} className="address-item">
                <span className="address-label">
                  <Map size={16} className="label-icon" />
                  Building Name/No:
                </span>
                <span className="address-value">SHK HAMAD BIN MAJED AL QASSIMI</span>
              </div>
              
              <div ref={el => addressItemsRef.current[1] = el} className="address-item">
                <span className="address-label">
                  <Target size={16} className="label-icon" />
                  Land Area:
                </span>
                <span className="address-value">Al Khabeesi</span>
              </div>
              
              <div ref={el => addressItemsRef.current[2] = el} className="address-item">
                <span className="address-label">
                  <MapPin size={16} className="label-icon" />
                  Plot Number:
                </span>
                <span className="address-value">490-0</span>
              </div>
              
              <div ref={el => addressItemsRef.current[3] = el} className="address-item">
                <span className="address-label">Land DM No:</span>
                <span className="address-value">128-153</span>
              </div>
              
              <div ref={el => addressItemsRef.current[4] = el} className="address-item">
                <span className="address-label">Makani No:</span>
                <span className="address-value">32613 96035</span>
              </div>
              
              <div ref={el => addressItemsRef.current[5] = el} className="address-item">
                <span className="address-label">Property Type:</span>
                <span className="address-value">Office (Commercial)</span>
              </div>
              
              <div ref={el => addressItemsRef.current[6] = el} className="address-item">
                <span className="address-label">Area Size:</span>
                <span className="address-value">71.00 Sq.m</span>
              </div>
              
              <div ref={el => addressItemsRef.current[7] = el} className="address-item">
                <span className="address-label">
                  <Clock size={16} className="label-icon" />
                  DEWA Premise No:
                </span>
                <span className="address-value">128048700</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
          padding: 6rem 0;
          background: linear-gradient(135deg, #fefbf6 0%, #f8f5f0 100%);
        }

        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .contact-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .contact-title {
          font-size: 3.2rem;
          font-weight: 800;
          color: #1a1a1a;
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }

        .contact-accent {
          background: linear-gradient(135deg, #034638 0%, #2a9d8f 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 900;
        }

        .contact-subtitle {
          font-size: 1.25rem;
          color: #666;
          line-height: 1.6;
          max-width: 500px;
          margin: 0 auto;
          font-weight: 500;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 1.5rem;
          padding: 2rem;
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(3, 70, 56, 0.08);
          transition: all 0.3s ease;
        }

        .contact-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }

        .contact-icon {
          background: linear-gradient(135deg, #034638 0%, #2a9d8f 100%);
          color: white;
          padding: 12px;
          border-radius: 12px;
          display: flex;
          flex-shrink: 0;
        }

        .contact-details h4 {
          margin-bottom: 0.5rem;
          color: #1a1a1a;
          font-size: 1.2rem;
          font-weight: 700;
        }

        .contact-details p {
          color: #666;
          line-height: 1.6;
          margin: 0;
        }

        .contact-cta-button {
          background: linear-gradient(135deg, #034638 0%, #2a9d8f 100%);
          color: white;
          padding: 1rem 2rem;
          border: none;
          border-radius: 12px;
          font-family: 'Montserrat', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          box-shadow: 0 8px 25px rgba(3, 70, 56, 0.25);
          margin-top: 1rem;
          width: fit-content;
        }

        .contact-cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(3, 70, 56, 0.35);
        }

        .address-card {
          background: white;
          padding: 2.5rem;
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(3, 70, 56, 0.08);
          height: fit-content;
        }

        .address-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .address-icon {
          background: linear-gradient(135deg, #034638 0%, #2a9d8f 100%);
          color: white;
          padding: 10px;
          border-radius: 10px;
        }

        .address-title {
          color: #034638;
          font-size: 1.4rem;
          font-weight: 700;
          margin: 0;
        }

        .address-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .address-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 0;
          border-bottom: 1px solid rgba(3, 70, 56, 0.1);
        }

        .address-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          color: #1a1a1a;
          font-size: 0.95rem;
        }

        .label-icon {
          color: #034638;
          opacity: 0.8;
        }

        .address-value {
          color: #666;
          font-weight: 500;
          font-size: 0.9rem;
          text-align: right;
        }

        @media (max-width: 968px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .contact-title {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 768px) {
          .contact-section {
            padding: 4rem 0;
          }

          .contact-container {
            padding: 0 1.5rem;
          }

          .contact-title {
            font-size: 2.2rem;
          }

          .contact-item {
            padding: 1.5rem;
          }

          .address-card {
            padding: 2rem;
          }

          .address-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }

          .address-value {
            text-align: left;
          }
        }

        @media (max-width: 480px) {
          .contact-container {
            padding: 0 1rem;
          }

          .contact-title {
            font-size: 2rem;
          }

          .contact-item {
            padding: 1.25rem;
            gap: 1rem;
          }

          .address-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;