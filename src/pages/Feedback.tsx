import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useBooking, Booking } from '../contexts/BookingContext';
import { Star, CheckCircle, MessageSquare } from 'lucide-react';

const Feedback: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const { bookings } = useBooking();
  
  const [booking, setBooking] = useState<Booking | null>(null);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const navigate = useNavigate();
  
  useEffect(() => {
    if (bookingId) {
      const foundBooking = bookings.find(b => b.id === bookingId);
      if (foundBooking) {
        setBooking(foundBooking);
      } else {
        navigate('/my-bookings');
      }
    }
  }, [bookingId, bookings, navigate]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!booking) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate feedback submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Redirect after a delay
      setTimeout(() => {
        navigate('/my-bookings');
      }, 3000);
    }, 1500);
  };
  
  if (isSuccess) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle size={32} className="text-green-600" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Thank You for Your Feedback!</h1>
        <p className="text-gray-600 mb-6">
          Your feedback helps us improve our parking services.
        </p>
        <button
          onClick={() => navigate('/my-bookings')}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Return to My Bookings
        </button>
      </div>
    );
  }
  
  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-2 rounded-full">
            <MessageSquare size={24} className="text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Share Your Feedback</h1>
        </div>
        
        {booking && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h2 className="font-medium text-gray-800 mb-2">Booking Details</h2>
            <div className="space-y-1 text-sm text-gray-600">
              <p>Location: {booking.locationName}</p>
              <p>Slot: {booking.slotNumber}</p>
              <p>Vehicle Type: {booking.vehicleType}</p>
              <p>Booking Time: {new Date(booking.createdAt).toLocaleString()}</p>
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rate Your Experience
            </label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="focus:outline-none"
                >
                  <Star
                    size={32}
                    fill={(hoveredRating || rating) >= star ? '#FFD700' : 'none'}
                    stroke={(hoveredRating || rating) >= star ? '#FFD700' : '#CBD5E0'}
                    className="transition-colors"
                  />
                </button>
              ))}
              <span className="ml-2 text-gray-600">
                {rating > 0 ? `${rating} out of 5` : 'Select rating'}
              </span>
            </div>
          </div>
          
          <div className="mb-6">
            <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
              Additional Comments
            </label>
            <textarea
              id="comment"
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Share your thoughts about the parking experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>
          </div>
          
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/my-bookings')}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition ${
                rating === 0 || isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
              }`}
              disabled={rating === 0 || isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Feedback;