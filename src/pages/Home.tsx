import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Shield, Car, Truck } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-blue-600 text-white rounded-xl">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1004403/pexels-photo-1004403.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')] bg-cover bg-center opacity-20"></div>
        <div className="relative z-10 px-6 py-24 md:py-32 max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Smart Parking And Booking Webpage
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Find and book parking spots with ease, avoid the hassle of searching for parking spaces.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg shadow-lg transition transform hover:scale-105">
              Register Now
            </Link>
            <Link to="/search" className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition transform hover:scale-105">
              Find Parking
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center transition-transform hover:transform hover:scale-105">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin size={32} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Find Parking</h3>
            <p className="text-gray-600">
              Search for available parking spots across various locations on campus.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center transition-transform hover:transform hover:scale-105">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock size={32} className="text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Book & Pay</h3>
            <p className="text-gray-600">
              Reserve your spot in advance, choose your duration, and pay securely online.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center transition-transform hover:transform hover:scale-105">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield size={32} className="text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">Park Safely</h3>
            <p className="text-gray-600">
              Park with confidence knowing your spot is reserved, or report issues instantly.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-100 py-16 rounded-xl">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <MapPin size={24} className="text-blue-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Location-based Search</h3>
                <p className="text-gray-600">
                  Find parking spots at Ghatkesar, Uppal, Bibinagar and other campus locations with real-time availability.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Car size={24} className="text-blue-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Vehicle Type Selection</h3>
                <p className="text-gray-600">
                  Choose between 2-wheeler and 4-wheeler parking spaces based on your vehicle type.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Clock size={24} className="text-blue-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Flexible Duration</h3>
                <p className="text-gray-600">
                  Set your parking duration in advance and only pay for the time you need.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center">
                  <Shield size={24} className="text-blue-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">Issue Reporting</h3>
                <p className="text-gray-600">
                  Report parking issues directly through the app and get immediate assistance from security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to simplify your parking experience?</h2>
          <p className="text-xl mb-8">
            Join ParkSmart today and never worry about finding a parking spot again.
          </p>
          <Link to="/register" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-lg shadow-lg inline-block transition transform hover:scale-105">
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;