import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking, ParkingSlot } from '../contexts/BookingContext';
import { Clock, MapPin, Car, Truck, Info } from 'lucide-react';

const Booking: React.FC = () => {
  const {
    selectedLocation,
    selectedVehicleType,
    selectedSlot,
    parkingDuration,
    getAvailableSlots,
    setSelectedSlot,
    setParkingDuration
  } = useBooking();
  
  const [availableSlots, setAvailableSlots] = useState<ParkingSlot[]>([]);
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect if no location or vehicle type is selected
    if (!selectedLocation || !selectedVehicleType) {
      navigate('/search');
      return;
    }
    
    // Get available slots
    const slots = getAvailableSlots(selectedLocation.id, selectedVehicleType);
    setAvailableSlots(slots);
  }, [selectedLocation, selectedVehicleType, getAvailableSlots, navigate]);
  
  const handleDurationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setParkingDuration(parseInt(e.target.value));
  };
  
  const handleSlotSelect = (slot: ParkingSlot) => {
    setSelectedSlot(slot);
  };
  
  const handleProceedToPayment = () => {
    if (!selectedSlot) {
      alert('Please select a parking slot');
      return;
    }
    
    navigate('/payment');
  };
  
  const getPricePerHour = () => {
    if (!selectedLocation || !selectedVehicleType) return 0;
    
    return selectedVehicleType === '2-wheeler'
      ? selectedLocation.pricePerHour2Wheeler
      : selectedLocation.pricePerHour4Wheeler;
  };
  
  const getTotalAmount = () => {
    return getPricePerHour() * parkingDuration;
  };
  
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Book Parking Slot</h1>
        
        {/* Location and Vehicle Info */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 rounded-full p-2 mt-1">
              <MapPin size={20} className="text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-800">{selectedLocation?.name}</h2>
              <p className="text-gray-600 text-sm">{selectedLocation?.address}</p>
              <div className="flex items-center mt-2">
                {selectedVehicleType === '2-wheeler' ? (
                  <Truck size={16} className="text-blue-600 mr-1" />
                ) : (
                  <Car size={16} className="text-blue-600 mr-1" />
                )}
                <span className="text-sm text-gray-700">
                  {selectedVehicleType === '2-wheeler' ? '2-Wheeler' : '4-Wheeler'}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Duration Selection */}
        <div className="mb-6">
          <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">
            Parking Duration
          </label>
          <div className="flex items-center gap-4">
            <select
              id="duration"
              className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={parkingDuration}
              onChange={handleDurationChange}
            >
              <option value="1">1 hour</option>
              <option value="2">2 hours</option>
              <option value="3">3 hours</option>
              <option value="4">4 hours</option>
              <option value="5">5 hours</option>
              <option value="6">6 hours</option>
              <option value="12">12 hours</option>
              <option value="24">24 hours</option>
            </select>
            <div className="text-gray-700">
              <Clock size={20} />
            </div>
          </div>
          
          <div className="mt-2 flex items-start gap-2 text-gray-600">
            <Info size={16} className="flex-shrink-0 mt-0.5" />
            <p className="text-sm">
              Total Amount: ₹{getTotalAmount()} (₹{getPricePerHour()}/hour × {parkingDuration} hours)
            </p>
          </div>
        </div>
        
        {/* Slot Selection */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Select a Parking Slot</h2>
          
          {availableSlots.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-6">
              {availableSlots.map(slot => (
                <button
                  key={slot.id}
                  className={`flex items-center justify-center p-4 border rounded-md transition ${
                    selectedSlot?.id === slot.id
                      ? 'bg-blue-100 border-blue-500 text-blue-700'
                      : 'border-gray-300 hover:border-blue-300'
                  }`}
                  onClick={() => handleSlotSelect(slot)}
                >
                  <span className="font-medium">{slot.slotNumber}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 bg-gray-50 rounded-md mb-6">
              <p className="text-gray-600">No available slots found for this selection.</p>
            </div>
          )}
        </div>
        
        {/* Booking Summary */}
        {selectedSlot && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-medium text-gray-800 mb-2">Booking Summary</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Location: {selectedLocation?.name}</p>
              <p>Vehicle Type: {selectedVehicleType === '2-wheeler' ? '2-Wheeler' : '4-Wheeler'}</p>
              <p>Slot Number: {selectedSlot.slotNumber}</p>
              <p>Duration: {parkingDuration} hour(s)</p>
              <p className="font-medium text-gray-800">Total Amount: ₹{getTotalAmount()}</p>
            </div>
          </div>
        )}
        
        <div className="flex justify-end">
          <button
            onClick={handleProceedToPayment}
            className={`px-6 py-2 rounded-md ${
              selectedSlot
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!selectedSlot}
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Booking;