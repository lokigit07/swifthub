import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Facebook size={20} />, href: "#", label: "Facebook" },
    { icon: <Twitter size={20} />, href: "#", label: "Twitter" },
    { icon: <Instagram size={20} />, href: "#", label: "Instagram" },
    { icon: <Linkedin size={20} />, href: "#", label: "LinkedIn" }
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">Swift Support Hub</div>
            <p className="footer-description">
              Providing exceptional business solutions and support services to help your company thrive in the digital age.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="social-link"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="footer-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3 className="footer-heading">Contact Info</h3>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin size={18} />
                <span>123 Business District, City, State 12345</span>
              </div>
              <div className="contact-item">
                <Phone size={18} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <Mail size={18} />
                <span>info@swiftsupporthub.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-text">
            &copy; {currentYear} Swift Support Hub LLC. All rights reserved.
          </div>
          <div className="footer-legal">
            <a href="#privacy" className="legal-link">Privacy Policy</a>
            <a href="#terms" className="legal-link">Terms of Service</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .main-footer {
          background: linear-gradient(135deg, #034638 0%, #1B5A4C 100%);
          color: #ffffff;
          padding: 3rem 0 1rem;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 2rem;
        }

        .footer-section {
          display: flex;
          flex-direction: column;
        }

        .footer-logo {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.8rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 1rem;
        }

        .footer-description {
          font-family: 'Inter', sans-serif;
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.6;
          margin-bottom: 1.5rem;
          max-width: 300px;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          color: #ffffff;
          transition: all 0.3s ease;
        }

        .social-link:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        .footer-heading {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          color: #ffffff;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .footer-link {
          color: rgba(255, 255, 255, 0.9);
          text-decoration: none;
          transition: all 0.3s ease;
          font-family: 'Inter', sans-serif;
        }

        .footer-link:hover {
          color: #ffffff;
          padding-left: 0.5rem;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          color: #034638;
          font-family: 'Inter', sans-serif;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-text {
          font-family: 'Inter', sans-serif;
          color: rgba(255, 255, 255, 0.9);
        }

        .footer-legal {
          display: flex;
          gap: 2rem;
        }

        .legal-link {
          color: rgba(255, 255, 255, 0.9);
          text-decoration: none;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .legal-link:hover {
          color: #ffffff;
        }

        /* Mobile Responsive */
        @media (max-width: 968px) {
          .footer-content {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }

          .footer-section:first-child {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }

          .footer-legal {
            gap: 1rem;
          }
        }

        @media (max-width: 480px) {
          .footer-container {
            padding: 0 1rem;
          }

          .footer-content {
            gap: 1.5rem;
          }

          .footer-logo {
            font-size: 1.5rem;
          }

          .footer-heading {
            font-size: 1.1rem;
          }

          .social-links {
            gap: 0.8rem;
          }

          .social-link {
            width: 36px;
            height: 36px;
          }
        }
      `}</style>

      {/* Add CSS variables for global usage */}
      <style jsx global>{`
        :root {
          --deep-jade: #034638;
          --light-jade: #2a9d8f;
          --tempered-black: #1a1a1a;
          --true-white: #ffffff;
          --cream: #FFFFF0;
        }
      `}</style>
    </footer>
  );
};

export default Footer;