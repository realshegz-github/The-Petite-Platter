import { Link } from "react-router";
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import logo from "../../assets/white-logo.png";
function Footer() {
   const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/menu', label: 'Menu' },
    { path: '/contact', label: 'Contact' },
  ];
  return (
     <footer className="bg-[#2C1810] text-[#E8CAB0] py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col">
            <Link to="/" className="mb-2">
    <img
      src={logo}
      alt="The Petite Platter"
      className="h-24 w-auto object-contain"
    />
  </Link>
            {/* <p className="text-sm opacity-90">Exquisite catering & gourmet culinary experiences</p> */}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-accent transition-colors">Menu</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent transition-colors">About</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <a href="tel:+2349036494557" className="hover:text-accent transition-colors">
                  0903 649 4557
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <a href="mailto:info@petiteplatter.com" className="hover:text-accent transition-colors">
                  info@petiteplatter.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>123 Gourmet Lane, Culinary City, Lagos, Nigeria</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Clock size={16} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p>Mon - Sat: 9am - 6pm</p>
                  <p>Sun: Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-secondary-foreground border-opacity-20 pt-8">
          <p className="text-center text-sm opacity-75">
            &copy; 2026 The Petite Platter. All rights reserved. | Crafted with culinary passion
          </p>
        </div>
        </div>
      </footer>
  );
}

export default Footer;
