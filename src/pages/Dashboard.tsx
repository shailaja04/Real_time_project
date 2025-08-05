import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import { MapPin, Clock, Calendar, CreditCard } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { getUserBookings } = useBooking();
  
  const userBookings = user ? getUserBookings(user.id) : [];
  const activeBookings = userBookings.filter(booking => booking.status === 'active');
  
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}!</h1>
        <p className="text-xl opacity-90">Manage your parking experience with ease.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link 
          to="/search"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition transform hover:scale-105"
        >
          <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
            <MapPin size={24} className="text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold mb-2 text-gray-800">Find Parking</h2>
          <p className="text-gray-600">
            Search for available parking spots across various locations.
          </p>
        </Link>
        
        <Link 
          to="/my-bookings"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition transform hover:scale-105"
        >
          <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
            <Clock size={24} className="text-green-600" />
          </div>
          <h2 className="text-xl font-semibold mb-2 text-gray-800">My Bookings</h2>
          <p className="text-gray-600">
            View and manage your current and past parking bookings.
          </p>
        </Link>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
            <Calendar size={24} className="text-purple-600" />
          </div>
          <h2 className="text-xl font-semibold mb-2 text-gray-800">Statistics</h2>
          <p className="text-gray-600">
            Total Bookings: {userBookings.length}
          </p>
          <p className="text-gray-600">
            Active Bookings: {activeBookings.length}
          </p>
        </div>
      </div>
      
      {activeBookings.length > 0 ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Active Bookings</h2>
          <div className="space-y-4">
            {activeBookings.map(booking => (
              <div 
                key={booking.id} 
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-gray-800">{booking.locationName}</h3>
                    <p className="text-gray-600 text-sm">Slot: {booking.slotNumber} ({booking.vehicleType})</p>
                    <div className="flex items-center mt-2 text-sm text-gray-500">
                      <Clock size={16} className="mr-1" />
                      <span>
                        {new Date(booking.startTime).toLocaleString()} - {new Date(booking.endTime).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      Active
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex justify-between">
                  <div className="flex items-center text-sm">
                    <CreditCard size={16} className="mr-1 text-blue-600" />
                    <span>₹{booking.totalAmount}</span>
                  </div>
                  <Link 
                    to={`/report-issue/${booking.id}`}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    Report Issue
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">No Active Bookings</h2>
          <p className="text-gray-600 mb-4">You don't have any active parking bookings.</p>
          <Link 
            to="/search"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Book Parking Now
          </Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;