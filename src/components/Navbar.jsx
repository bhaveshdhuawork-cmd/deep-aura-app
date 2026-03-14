import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, ChevronDown } from 'lucide-react';
import logo from '../assets/deep-logo.png';
import './Navbar.css';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [policiesOpen, setPoliciesOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setPoliciesOpen(false);
  }, [location.pathname]);

  // Smooth scroll listener for sticky blur effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar premium-nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-content">
        <Link to="/" className="nav-logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img src={logo} alt="DeepAura Logo" className="logo-image" style={{ height: '64px', width: 'auto' }} />
        </Link>


        {/* Desktop Links */}
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/career" className="nav-link">Careers</Link>

          {/* Policies Dropdown - Desktop */}
          <div
            className="nav-dropdown"
            onMouseEnter={() => setPoliciesOpen(true)}
            onMouseLeave={() => setPoliciesOpen(false)}
            style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
          >
            <span className="nav-link" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Policies <ChevronDown size={14} />
            </span>
            {policiesOpen && (
              <div className="dropdown-menu glass">
                <Link to="/terms" className="dropdown-item">Terms & Conditions</Link>
                <Link to="/privacy" className="dropdown-item">Privacy Policy</Link>
              </div>
            )}
          </div>

          <Link to="/contact" className="nav-link">Contact</Link>
        </div>

        {/* Desktop Actions */}
        <div className="nav-actions">
          <Link to="/contact">
            <button className="btn btn-glow btn-sm">
              Contact <ChevronRight size={16} />
            </button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-menu glass ${mobileMenuOpen ? 'open' : ''}`}>
        <Link to="/" className="mobile-link">Home</Link>
        <Link to="/about" className="mobile-link">About</Link>
        <Link to="/career" className="mobile-link">Careers</Link>

        {/* Policies Dropdown - Mobile */}
        <div className="mobile-dropdown">
          <button
            className="mobile-link"
            style={{ width: '100%', display: 'flex', justifyContent: 'space-between', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', borderBottom: '1px solid var(--border-light)' }}
            onClick={() => setPoliciesOpen(!policiesOpen)}
          >
            Policies <ChevronDown size={18} style={{ transform: policiesOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
          </button>
          {policiesOpen && (
            <div className="mobile-dropdown-content" style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column' }}>
              <Link to="/terms" className="mobile-link" style={{ fontSize: '14px', border: 'none' }}>Terms & Conditions</Link>
              <Link to="/privacy" className="mobile-link" style={{ fontSize: '14px', border: 'none' }}>Privacy Policy</Link>
            </div>
          )}
        </div>

        <Link to="/contact" className="mobile-link">Contact</Link>

        <div className="mobile-actions mt-4">
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} style={{ width: '100%' }}>
            <button className="btn btn-glow w-full">Contact</button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
