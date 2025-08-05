import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white pt-10 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Car size={24} />
              <h3 className="text-xl font-bold">ParkSmart</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Smart parking solutions for your college campus. Find and book parking spots easily, report issues, and enjoy a hassle-free parking experience.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition">Home</Link>
              </li>
              <li>
                <Link to="/search" className="text-gray-300 hover:text-white transition">Find Parking</Link>
              </li>
              <li>
                <Link to="/my-bookings" className="text-gray-300 hover:text-white transition">My Bookings</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <MapPin size={18} />
                <span className="text-gray-300">College Campus, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} />
                <a href="mailto:contact@parksmart.com" className="text-gray-300 hover:text-white transition">
                  contact@parksmart.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} />
                <a href="tel:+1234567890" className="text-gray-300 hover:text-white transition">
                  +123 456 7890
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} ParkSmart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;