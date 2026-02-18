import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import ScrollAnimation from './ScrollAnimation';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { 
      name: 'Services', 
      href: '#services',
      dropdown: [
        { name: 'Business Consultancy', href: '#consultancy-detail' },
        { name: 'Software Development', href: '#development-detail' },
        { name: 'Digital Marketing', href: '#marketing-detail' },
        { name: 'Call Center', href: '#callcenter' }
      ]
    },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          width: 100%;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          z-index: 1000;
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          border-bottom: 1px solid rgba(3, 70, 56, 0.1);
        }

        .header.scrolled {
          background: rgba(255, 255, 255, 0.98);
          box-shadow: 0 8px 32px rgba(3, 70, 56, 0.1);
          padding: 0.2rem 0;
        }

        .nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .logo {
          font-family: 'Montserrat', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: var(--deep-jade);
          background: linear-gradient(135deg, var(--deep-jade) 0%, #2a9d8f 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          position: relative;
          padding: 0.5rem 0;
        }

        .logo::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(135deg, var(--deep-jade) 0%, #2a9d8f 100%);
          transition: width 0.3s ease;
        }

        .logo:hover::after {
          width: 100%;
        }

        .nav-menu {
          display: flex;
          list-style: none;
          gap: 2.5rem;
          align-items: center;
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          text-decoration: none;
          color: var(--tempered-black);
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          transition: all 0.3s ease;
          padding: 0.5rem 0;
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .nav-link::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(135deg, var(--deep-jade) 0%, #2a9d8f 100%);
          transition: width 0.3s ease;
        }

        .nav-link:hover {
          color: var(--deep-jade);
          transform: translateY(-1px);
        }

        .nav-link:hover::before {
          width: 100%;
        }

        .dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          border-radius: 12px;
          padding: 1rem 0;
          min-width: 220px;
          box-shadow: 0 20px 40px rgba(3, 70, 56, 0.15);
          border: 1px solid rgba(3, 70, 56, 0.1);
          opacity: 0;
          visibility: hidden;
          transform: translateY(10px);
          transition: all 0.3s ease;
        }

        .nav-item:hover .dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-item {
          display: block;
          padding: 0.8rem 1.5rem;
          color: var(--tempered-black);
          text-decoration: none;
          font-family: 'Montserrat', sans-serif;
          font-weight: 500;
          transition: all 0.3s ease;
          border-left: 3px solid transparent;
        }

        .dropdown-item:hover {
          background: rgba(3, 70, 56, 0.05);
          color: var(--deep-jade);
          border-left-color: var(--deep-jade);
          transform: translateX(5px);
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--deep-jade);
          padding: 0.5rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          background: rgba(3, 70, 56, 0.05);
        }

        .mobile-menu-btn:hover {
          background: rgba(3, 70, 56, 0.1);
          transform: scale(1.05);
        }

        /* Mobile Styles */
        @media (max-width: 968px) {
          .nav {
            padding: 1rem 1.5rem;
          }

          .mobile-menu-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1001;
          }

          .nav-menu {
            position: fixed;
            top: 0;
            right: -100%;
            width: 85%;
            max-width: 400px;
            height: 100vh;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(30px);
            flex-direction: column;
            padding: 6rem 2rem 2rem;
            box-shadow: -10px 0 50px rgba(3, 70, 56, 0.2);
            transition: right 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            gap: 0;
            z-index: 1000;
          }

          .nav-menu.active {
            right: 0;
          }

          .nav-item {
            width: 100%;
            border-bottom: 1px solid rgba(3, 70, 56, 0.1);
          }

          .nav-link {
            padding: 1.2rem 0;
            font-size: 1.1rem;
            width: 100%;
            justify-content: space-between;
          }

          .dropdown {
            position: static;
            background: transparent;
            box-shadow: none;
            border: none;
            padding: 0;
            max-height: 0;
            overflow: hidden;
            transition: all 0.3s ease;
            opacity: 1;
            visibility: visible;
          }

          .dropdown.active {
            max-height: 300px;
            padding: 0.5rem 0 0.5rem 1rem;
          }

          .dropdown-item {
            padding: 0.8rem 0;
            font-size: 1rem;
            border-left: none;
            border-bottom: none;
          }

          .dropdown-item:hover {
            background: transparent;
            transform: none;
          }

          .logo {
            font-size: 24px;
            z-index: 1001;
          }
        }

        @media (max-width: 480px) {
          .nav {
            padding: 0.8rem 1rem;
          }

          .logo {
            font-size: 22px;
          }

          .nav-menu {
            width: 90%;
            padding: 5rem 1.5rem 2rem;
          }

          .nav-link {
            font-size: 1rem;
            padding: 1rem 0;
          }
        }

        /* Animation for menu items */
        .nav-item {
          opacity: 0;
          transform: translateY(-10px);
          animation: slideInDown 0.5s ease forwards;
        }

        .nav-item:nth-child(1) { animation-delay: 0.1s; }
        .nav-item:nth-child(2) { animation-delay: 0.2s; }
        .nav-item:nth-child(3) { animation-delay: 0.3s; }
        .nav-item:nth-child(4) { animation-delay: 0.4s; }
        .nav-item:nth-child(5) { animation-delay: 0.5s; }

        @keyframes slideInDown {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Scroll animation styles */
        .scroll-animation {
          opacity: 0;
          transform: translateY(-20px);
          transition: all 0.6s ease;
        }

        .scroll-animation.animate {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <nav className="nav">
        <ScrollAnimation animation="slide-in-left">
          <div className="logo">Swift Support Hub</div>
        </ScrollAnimation>
        
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {navItems.map((item, index) => (
            <li key={index} className="nav-item">
              {item.dropdown ? (
                <>
                  <a 
                    href={item.href} 
                    className="nav-link"
                    onClick={(e) => {
                      if (window.innerWidth <= 968) {
                        e.preventDefault();
                        setActiveDropdown(activeDropdown === index ? null : index);
                      }
                    }}
                  >
                    {item.name}
                    <ChevronDown size={16} />
                  </a>
                  <div className={`dropdown ${activeDropdown === index ? 'active' : ''}`}>
                    {item.dropdown.map((dropdownItem, dropdownIndex) => (
                      <a 
                        key={dropdownIndex}
                        href={dropdownItem.href} 
                        className="dropdown-item"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setActiveDropdown(null);
                        }}
                      >
                        {dropdownItem.name}
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <a 
                  href={item.href} 
                  className="nav-link"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setActiveDropdown(null);
                  }}
                >
                  {item.name}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;