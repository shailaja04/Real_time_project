import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useBooking, Booking } from '../contexts/BookingContext';
import { AlertTriangle, Send } from 'lucide-react';
import emailjs from 'emailjs-com';

const ReportIssue: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const { user } = useAuth();
  const { bookings, reportIssue } = useBooking();
  
  const [booking, setBooking] = useState<Booking | null>(null);
  const [issueType, setIssueType] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  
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
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || !booking) {
      return;
    }
    
    setIsSubmitting(true);
    setError('');
    
    try {
      // Create report in our system
      const report = await reportIssue(
        booking.id,
        user.id,
        user.name,
        booking.locationName,
        issueType,
        description
      );
      
      // Send email to security using EmailJS
      const templateParams = {
        subject: `Parking Issue Report - ${issueType}`,
        location: booking.locationName,
        issue_type: issueType,
        description: description,
        user_name: user.name,
        booking_id: booking.id,
        report_time: new Date().toLocaleString()
      };
      
      await emailjs.send(
        'service_576b748',
        'template_58fhfh7',
        templateParams,
        'mm0eKk8mZo4xjhvsa'
      );
      
      setIsSuccess(true);
      
      // Redirect after a delay
      setTimeout(() => {
        navigate('/my-bookings');
      }, 3000);
    } catch (err) {
      console.error('Error reporting issue:', err);
      setError('Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  if (isSuccess) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <Send size={32} className="text-green-600" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Report Submitted!</h1>
        <p className="text-gray-600 mb-6">
          Your issue has been reported to the security team. They will investigate and resolve it as soon as possible.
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
          <div className="bg-orange-100 p-2 rounded-full">
            <AlertTriangle size={24} className="text-orange-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Report an Issue</h1>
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
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="issueType" className="block text-sm font-medium text-gray-700 mb-2">
              Issue Type
            </label>
            <select
              id="issueType"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
              required
            >
              <option value="">Select an issue type</option>
              <option value="Slot Occupied">Slot Occupied by Another Vehicle</option>
              <option value="Unable to Find Slot">Unable to Find Slot</option>
              <option value="Damage to Vehicle">Damage to Vehicle</option>
              <option value="Security Concern">Security Concern</option>
              <option value="Other">Other</option>
            </select>
          </div>
          
          <div className="mb-6">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              id="description"
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Please provide details about the issue..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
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
              className={`flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition ${
                isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
              }`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white\" xmlns="http://www.w3.org/2000/svg\" fill="none\" viewBox="0 0 24 24">
                    <circle className="opacity-25\" cx="12\" cy="12\" r="10\" stroke="currentColor\" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>Submit Report</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportIssue;