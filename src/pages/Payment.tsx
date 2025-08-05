import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import { CreditCard, CheckCircle, Clock, MapPin, Car, Truck } from 'lucide-react';

const Payment: React.FC = () => {
  const { user } = useAuth();
  const {
    selectedLocation,
    selectedVehicleType,
    selectedSlot,
    parkingDuration,
    createBooking,
    completePayment
  } = useBooking();
  
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaymentComplete, setIsPaymentComplete] = useState(false);
  const [bookingId, setBookingId] = useState('');
  
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect if necessary data is missing
    if (!selectedLocation || !selectedVehicleType || !selectedSlot) {
      navigate('/search');
    }
  }, [selectedLocation, selectedVehicleType, selectedSlot, navigate]);
  
  const getPricePerHour = () => {
    if (!selectedLocation || !selectedVehicleType) return 0;
    
    return selectedVehicleType === '2-wheeler'
      ? selectedLocation.pricePerHour2Wheeler
      : selectedLocation.pricePerHour4Wheeler;
  };
  
  const getTotalAmount = () => {
    return getPricePerHour() * parkingDuration;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      navigate('/login');
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // Create booking
      const booking = await createBooking(user.id, user.name);
      setBookingId(booking.id);
      
      // Simulate payment processing
      setTimeout(async () => {
        await completePayment(booking.id);
        setIsPaymentComplete(true);
        
        // Redirect after a delay
        setTimeout(() => {
          navigate('/my-bookings');
        }, 3000);
      }, 2000);
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to process payment. Please try again.');
      setIsProcessing(false);
    }
  };
  
  if (isPaymentComplete) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle size={32} className="text-green-600" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">
          Your booking has been confirmed. You will be redirected to your bookings page shortly.
        </p>
        <div className="bg-gray-50 rounded-lg p-4 text-left mb-6">
          <h3 className="font-medium text-gray-800 mb-2">Booking Details</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>Booking ID: {bookingId}</p>
            <p>Location: {selectedLocation?.name}</p>
            <p>Slot Number: {selectedSlot?.slotNumber}</p>
            <p>Duration: {parkingDuration} hour(s)</p>
            <p>Amount Paid: ₹{getTotalAmount()}</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/my-bookings')}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          View My Bookings
        </button>
      </div>
    );
  }
  
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Payment</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Booking Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Booking Summary</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-800">{selectedLocation?.name}</p>
                  <p className="text-sm text-gray-600">{selectedLocation?.address}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                {selectedVehicleType === '2-wheeler' ? (
                  <Truck size={18} className="text-blue-600 flex-shrink-0" />
                ) : (
                  <Car size={18} className="text-blue-600 flex-shrink-0" />
                )}
                <p className="text-gray-700">
                  {selectedVehicleType === '2-wheeler' ? '2-Wheeler' : '4-Wheeler'} - Slot {selectedSlot?.slotNumber}
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-blue-600 flex-shrink-0" />
                <p className="text-gray-700">{parkingDuration} hour(s)</p>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between text-gray-600">
                <span>Price per hour</span>
                <span>₹{getPricePerHour()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Duration</span>
                <span>{parkingDuration} hour(s)</span>
              </div>
              <div className="flex justify-between font-medium text-gray-800 mt-2">
                <span>Total Amount</span>
                <span>₹{getTotalAmount()}</span>
              </div>
            </div>
          </div>
          
          {/* Payment Form */}
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Card Details</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  id="cardNumber"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  required
                  maxLength={19}
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="cardName" className="block text-sm font-medium text-gray-700 mb-1">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  id="cardName"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="John Doe"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    id="expiryDate"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="MM/YY"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    required
                    maxLength={5}
                  />
                </div>
                
                <div>
                  <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
                    CVV
                  </label>
                  <input
                    type="text"
                    id="cvv"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    required
                    maxLength={3}
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className={`w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition ${
                  isProcessing ? 'opacity-70 cursor-not-allowed' : ''
                }`}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white\" xmlns="http://www.w3.org/2000/svg\" fill="none\" viewBox="0 0 24 24">
                      <circle className="opacity-25\" cx="12\" cy="12\" r="10\" stroke="currentColor\" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <CreditCard size={20} />
                    <span>Pay ₹{getTotalAmount()}</span>
                  </>
                )}
              </button>
              
              <p className="text-xs text-gray-500 mt-4 text-center">
                For demo purposes, you can enter any valid-looking credit card details.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;