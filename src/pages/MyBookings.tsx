import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useBooking, Booking } from '../contexts/BookingContext';
import { MapPin, Calendar, Clock, AlertTriangle, MessageSquare } from 'lucide-react';

const MyBookings: React.FC = () => {
  const { user } = useAuth();
  const { getUserBookings } = useBooking();
  
  const [activeTab, setActiveTab] = useState<'active' | 'completed' | 'cancelled'>('active');
  
  const userBookings = user ? getUserBookings(user.id) : [];
  
  const filteredBookings = userBookings.filter(booking => {
    if (activeTab === 'active') return booking.status === 'active';
    if (activeTab === 'completed') return booking.status === 'completed';
    if (activeTab === 'cancelled') return booking.status === 'cancelled';
    return true;
  });
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };
  
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Bookings</h1>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            className={`px-4 py-2 font-medium text-sm border-b-2 ${
              activeTab === 'active' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('active')}
          >
            Active
          </button>
          <button
            className={`px-4 py-2 font-medium text-sm border-b-2 ${
              activeTab === 'completed' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('completed')}
          >
            Completed
          </button>
          <button
            className={`px-4 py-2 font-medium text-sm border-b-2 ${
              activeTab === 'cancelled' 
                ? 'border-blue-600 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('cancelled')}
          >
            Cancelled
          </button>
        </div>
        
        {/* Bookings List */}
        {filteredBookings.length > 0 ? (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No {activeTab} bookings found.</p>
            {activeTab === 'active' && (
              <Link 
                to="/search"
                className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Book Parking Now
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

interface BookingCardProps {
  booking: Booking;
}

const BookingCard: React.FC<BookingCardProps> = ({ booking }) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">Active</span>;
      case 'completed':
        return <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">Completed</span>;
      case 'cancelled':
        return <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">Cancelled</span>;
      default:
        return null;
    }
  };
  
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-gray-800">{booking.locationName}</h3>
          <div className="flex items-center text-sm text-gray-600 mt-1">
            <MapPin size={14} className="mr-1" />
            <span>Slot: {booking.slotNumber} ({booking.vehicleType})</span>
          </div>
        </div>
        <div>
          {getStatusBadge(booking.status)}
        </div>
      </div>
      
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
        <div className="flex items-center">
          <Calendar size={14} className="mr-1" />
          <span>Booked on: {new Date(booking.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center">
          <Clock size={14} className="mr-1" />
          <span>Duration: {booking.duration} hour(s)</span>
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm">
          <span className="text-gray-600">Amount: </span>
          <span className="font-medium text-gray-800">₹{booking.totalAmount}</span>
        </div>
        
        <div className="flex space-x-2">
          {booking.status === 'active' && (
            <>
              <Link 
                to={`/report-issue/${booking.id}`}
                className="flex items-center text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded hover:bg-orange-200 transition"
              >
                <AlertTriangle size={12} className="mr-1" />
                Report Issue
              </Link>
              
              <Link 
                to={`/feedback/${booking.id}`}
                className="flex items-center text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded hover:bg-blue-200 transition"
              >
                <MessageSquare size={12} className="mr-1" />
                Feedback
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBookings;