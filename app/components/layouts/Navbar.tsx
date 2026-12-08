import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { useState,useEffect } from "react";
import brownLogo from "../../assets/brown-logo.png";
import whiteLogo from "../../assets/white-logo.png";
export function Navbar() {
   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu on any navigation; only jump to the top when the page
  // itself changes, not when just the query string changes (e.g. menu tabs).
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/menu', label: 'Menu' },
    { path: '/contact', label: 'Contact' },
  ];
  return (
    <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent '
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
           <Link to="/" className="flex items-center">
  <img
    src={scrolled ? brownLogo : whiteLogo}
    alt="The Petite Platter"
    className="h-10 lg:h-16 w-auto object-contain"
  />
</Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm lg:text-base tracking-wide transition-colors duration-200 ${
  location.pathname === link.path
    ? 'text-[#9F5A3B] font-medium'
    : scrolled
      ? 'text-gray-800 hover:text-[#9F5A3B]'
      : 'text-white hover:text-[#E8CAB0]'
}`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact#enquiry-form"
                className="px-6 py-2.5 rounded-md text-white transition-all duration-200 hover:shadow-lg"
                style={{ backgroundColor: '#9F5A3B' }}
              >
                Enquire Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
           <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 rounded-md transition-colors ${
            scrolled
              ? "text-gray-700 hover:bg-gray-100"
              : "text-white hover:bg-white/10"
          }`}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="container mx-auto px-4 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block py-2 text-base transition-colors ${
                    location.pathname === link.path
                      ? 'text-[#9F5A3B] font-medium'
                      : 'text-gray-700'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="block w-full text-center px-6 py-3 rounded-md text-white"
                style={{ backgroundColor: '#9F5A3B' }}
              >
                Enquire Now
              </Link>
            </div>
          </div>
        )}
      </header>
        
  );
}
