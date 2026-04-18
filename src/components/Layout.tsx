import { Link, useLocation } from "react-router-dom";
import { Menu, X, Mail, MapPin, Phone, ArrowRight, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Equipment", path: "/equipment" },
    { name: "Materials", path: "/materials" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-outline-variant/40 py-3" : "bg-white/80 backdrop-blur-sm py-4 md:py-5"}`}>
      <div className="flex justify-between items-center px-6 max-w-7xl mx-auto">
        <Link to="/" className="text-lg md:text-xl font-bold tracking-tight font-headline text-primary">
          Pearlwyn Infra
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-body font-medium text-sm transition-colors duration-200 ${
                location.pathname === link.path
                  ? "text-secondary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-primary text-white px-6 py-2.5 font-headline font-semibold text-sm hover:bg-primary-container transition-colors"
          >
            Get a Quote
          </Link>
        </div>

        <button className="md:hidden p-2 text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden absolute top-full left-0 w-full bg-white border-b border-outline-variant shadow-lg overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 + 0.08 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-base font-headline font-semibold block ${
                      location.pathname === link.path ? "text-secondary" : "text-primary"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full bg-primary text-white py-3.5 font-headline font-semibold text-sm text-center block mt-2"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      {/* CTA Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="font-headline font-bold text-2xl md:text-3xl mb-2 tracking-tight">Ready to start your project?</h2>
            <p className="text-slate-400 text-sm md:text-base">Partner with us for reliable equipment and premium materials.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3.5 font-headline font-semibold text-sm hover:bg-slate-100 transition-colors shrink-0">
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
          <div>
            <span className="text-lg font-bold text-white mb-4 block font-headline tracking-tight">Pearlwyn Infra</span>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Providing top-tier infrastructure solutions and heavy machinery rentals across Kerala, India.
            </p>
            <div className="flex gap-3">
              <a href="mailto:contact@pearlwyninfra.com" className="w-8 h-8 bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors">
                <Mail size={14} />
              </a>
              <a href="tel:+918004567890" className="w-8 h-8 bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors">
                <Phone size={14} />
              </a>
            </div>
          </div>
          <div>
            <h5 className="font-headline font-semibold text-white mb-4 uppercase tracking-widest text-xs">
              Quick Links
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/equipment" className="text-slate-400 hover:text-white transition-colors">Equipment Rental</Link></li>
              <li><Link to="/materials" className="text-slate-400 hover:text-white transition-colors">Material Supply</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-headline font-semibold text-white mb-4 uppercase tracking-widest text-xs">
              Services
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/equipment" className="text-slate-400 hover:text-white transition-colors">Tipper Rental</Link></li>
              <li><Link to="/equipment" className="text-slate-400 hover:text-white transition-colors">Excavator Rental</Link></li>
              <li><Link to="/materials" className="text-slate-400 hover:text-white transition-colors">M-Sand & P-Sand</Link></li>
              <li><Link to="/materials" className="text-slate-400 hover:text-white transition-colors">Aggregates</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-headline font-semibold text-white mb-4 uppercase tracking-widest text-xs">
              Headquarters
            </h5>
            <div className="flex gap-3 mb-4">
              <MapPin size={16} className="text-secondary shrink-0 mt-0.5" />
              <p className="text-slate-400 text-sm leading-relaxed">
                Mannarkkad,<br />
                Palakkad, Kerala,<br />
                India
              </p>
            </div>
            <div className="flex gap-3">
              <Phone size={16} className="text-secondary shrink-0 mt-0.5" />
              <p className="text-slate-400 text-sm">+91 94464 84509</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-500">© {currentYear} Pearlwyn Infra. All rights reserved.</p>
          <span className="text-slate-600 text-[10px] font-semibold uppercase tracking-widest">
            Built with Excellence
          </span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919446484509"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[60] group"
    >
      <div className="bg-[#25D366] text-white w-13 h-13 md:w-14 md:h-14 rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-200">
        <MessageCircle size={26} fill="white" />
      </div>
      <div className="hidden md:block absolute right-16 top-1/2 -translate-y-1/2 bg-white text-primary font-semibold px-3 py-1.5 rounded-md shadow-md text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        Chat with us
      </div>
    </a>
  );
}
