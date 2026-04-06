import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, Mail, Phone } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import Logo from './Logo';
import Concierge from './Concierge';

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navBg = isScrolled || !isHome ? 'bg-gradient-to-r from-sunset-red to-golden-candlelight backdrop-blur-md text-sand-beige py-4 shadow-lg' : 'bg-transparent text-sand-beige py-6';

  return (
    <div className="min-h-screen bg-sand-beige text-earth-brown font-sans selection:bg-sunset-red selection:text-sand-beige flex flex-col">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${navBg}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3">
            <Logo className="h-16 w-auto" />
          </Link>
          
          <div className="hidden md:flex items-center space-x-8 text-sm tracking-widest uppercase">
            <Link to="/" className="hover:text-golden-candlelight transition-colors">Home</Link>
            <Link to="/about" className="hover:text-golden-candlelight transition-colors">About Us</Link>
            <Link to="/services" className="hover:text-golden-candlelight transition-colors">Services</Link>
            <Link to="/blog" className="hover:text-golden-candlelight transition-colors">Blog</Link>
            <Link to="/contact" className="border border-current px-6 py-2 hover:bg-sand-beige hover:text-earth-brown transition-colors">
              Enquire Now
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {/* Scroll Progress Indicator */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-sand-beige origin-left"
          style={{ scaleX }}
        />
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-earth-brown text-sand-beige flex flex-col items-center justify-center space-y-8 text-xl font-serif tracking-widest uppercase">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact" className="border border-sand-beige px-8 py-3 mt-4 hover:bg-sand-beige hover:text-earth-brown transition-colors">
            Enquire Now
          </Link>
        </div>
      )}

      <main className="flex-grow">
        <Outlet />
      </main>

      <Concierge />

      {/* Footer */}
      <footer className="bg-earth-brown text-sand-beige py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6">
              <Logo className="h-16 w-auto" />
            </div>
            <p className="text-sand-beige/60 font-light max-w-sm mb-8">
              Exclusive yet grounded, adventurous yet peaceful. Your journey into the heart of Botswana begins here.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-xl mb-6 text-golden-candlelight">Explore</h4>
            <ul className="space-y-4 text-sm tracking-widest uppercase text-sand-beige/80">
              <li><Link to="/about" className="hover:text-white transition-colors">The Okavango Delta</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Commitment to Sustainability</Link></li>
              <li><Link to="/#gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-xl mb-6 text-golden-candlelight">Contact</h4>
            <ul className="space-y-4 text-sm text-sand-beige/80 font-light">
              <li className="flex items-start gap-3"><MapPin size={16} className="mt-1 flex-shrink-0" /> <span>Lot 37477 Sedie Ward,<br/>Route 10 Road, Maun, Botswana</span></li>
              <li className="flex items-center gap-3"><Mail size={16} /> <a href="mailto:bookings@thaogesafaris.com" className="hover:text-white">bookings@thaogesafaris.com</a></li>
              <li className="flex items-center gap-3"><Phone size={16} /> <a href="tel:+26771424372" className="hover:text-white">+267 714 243 72</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-sand-beige/20 text-center text-sm text-sand-beige/40 font-light">
          &copy; {new Date().getFullYear()} Thaoge Safaris. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
