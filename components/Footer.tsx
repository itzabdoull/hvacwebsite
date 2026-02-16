
import React from 'react';
import { Link } from 'react-router-dom';
import { Wind, MapPin, Phone, Clock, Mail, Instagram, Facebook, Star } from 'lucide-react';
import { BUSINESS_DETAILS, SERVICES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-1.5 rounded">
                <Wind className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                BASSEAL <span className="text-blue-500">HVAC</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Lagos' most trusted HVAC professionals. Delivering 5-star comfort and reliability to residential and commercial clients since inception.
            </p>
            <div className="flex items-center space-x-1 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
              <span className="ml-2 text-white font-semibold">{BUSINESS_DETAILS.rating} Rating</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6">Our Services</h3>
            <ul className="space-y-3 text-sm">
              {SERVICES.slice(0, 5).map(service => (
                <li key={service.id}>
                  <Link to="/services" className="hover:text-blue-400 transition-colors">{service.title}</Link>
                </li>
              ))}
              <li><Link to="/services" className="text-blue-400 font-semibold mt-2 block">View All Services →</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="mr-3 text-blue-500 shrink-0" size={18} />
                <span>{BUSINESS_DETAILS.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3 text-blue-500 shrink-0" size={18} />
                <a href={`tel:${BUSINESS_DETAILS.phoneRaw}`} className="hover:text-white">{BUSINESS_DETAILS.phone}</a>
              </li>
              <li className="flex items-center">
                <Clock className="mr-3 text-blue-500 shrink-0" size={18} />
                <span>{BUSINESS_DETAILS.hours}</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-3 text-blue-500 shrink-0" size={18} />
                <span>{BUSINESS_DETAILS.email}</span>
              </li>
            </ul>
          </div>

          {/* Business Socials */}
          <div>
            <h3 className="text-white font-bold mb-6">Stay Connected</h3>
            <p className="text-sm mb-6">Follow us for maintenance tips and seasonal offers.</p>
            <div className="flex space-x-4">
              <a href="#" className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 transition-all text-white">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-slate-800 p-3 rounded-full hover:bg-blue-600 transition-all text-white">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} BASSEAL HVAC Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
