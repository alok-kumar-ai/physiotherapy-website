import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Heart, ArrowUp, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-gradient-to-b from-primary-900 to-primary-950 text-white relative">
      {/* Wave Decoration */}
      <div className="absolute -top-px left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="currentColor" className="text-primary-900"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <div>
                <h3 className="font-bold text-white leading-tight">Rayyan</h3>
                <span className="text-xs text-primary-300">Physiotherapy Center</span>
              </div>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed mb-5">
              Providing expert physiotherapy care to help you restore movement, relieve pain, and live a better life. Your health is our priority.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-primary-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/services', label: 'Our Services' },
                { to: '/appointment', label: 'Book Appointment' },
                { to: '/contact', label: 'Contact Us' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-primary-200 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary-400 rounded-full" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-lg">Our Services</h3>
            <ul className="space-y-3">
              {['Manual Therapy', 'Electrotherapy', 'Rehabilitation', 'Acupuncture', 'Home Visits', 'Post-Surgery Rehab'].map(service => (
                <li key={service}>
                  <Link to="/services" className="text-primary-200 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary-400 rounded-full" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-5 text-lg">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm">
                <MapPin size={18} className="text-primary-400 shrink-0 mt-0.5" />
                <span className="text-primary-200">Dr Mannan Ke Barabar Me, Imli Chowk, Jalandhari Sarai, Budaun</span>
              </li>
              <li className="flex gap-3 text-sm">
                <Phone size={18} className="text-primary-400 shrink-0" />
                <a href="tel:7830732742" className="text-primary-200 hover:text-white transition-colors">+91 7830732742</a>
              </li>
              <li className="flex gap-3 text-sm">
                <Mail size={18} className="text-primary-400 shrink-0" />
                <span className="text-primary-200">info@rayyanphysio.com</span>
              </li>
              <li className="flex gap-3 text-sm">
                <Clock size={18} className="text-primary-400 shrink-0" />
                <div className="text-primary-200">
                  <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
                  <p>Sunday: By Appointment</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-300 text-sm flex items-center gap-1">
            © 2025 Rayyan Physiotherapy Center. Made with <Heart size={14} className="text-red-400 fill-red-400" /> for our patients.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-primary-700 hover:bg-primary-600 rounded-xl flex items-center justify-center transition-colors"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
