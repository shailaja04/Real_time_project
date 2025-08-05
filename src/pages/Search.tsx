import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking, ParkingLocation } from '../contexts/BookingContext';
import { MapPin, Car, Truck } from 'lucide-react';

const Search: React.FC = () => {
  const { 
    locations, 
    setSelectedLocation, 
    setSelectedVehicleType 
  } = useBooking();
  
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  
  const filteredLocations = locations.filter(location => 
    location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.address.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleLocationSelect = (location: ParkingLocation, vehicleType: '2-wheeler' | '4-wheeler') => {
    setSelectedLocation(location);
    setSelectedVehicleType(vehicleType);
    navigate('/booking');
  };
  
  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Find Parking</h1>
        
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <MapPin className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search for location (e.g., Ghatkesar, Uppal, Bibinagar)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          {filteredLocations.length > 0 ? (
            filteredLocations.map(location => (
              <div 
                key={location.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition"
              >
                <h2 className="text-lg font-semibold text-gray-800">{location.name}</h2>
                <p className="text-gray-600 mb-4">{location.address}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="border border-gray-200 rounded-md p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center">
                        <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center mr-2">
                          <Truck size={16} className="text-blue-600" />
                        </div>
                        <span className="font-medium">2-Wheeler</span>
                      </div>
                      <span className={`text-sm font-medium px-2.5 py-0.5 rounded ${
                        location.availableSlots2Wheeler > 0 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {location.availableSlots2Wheeler} / {location.totalSlots2Wheeler} Available
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">Price: ₹{location.pricePerHour2Wheeler}/hour</p>
                    <button
                      onClick={() => handleLocationSelect(location, '2-wheeler')}
                      className={`w-full py-2 px-4 rounded-md text-center ${
                        location.availableSlots2Wheeler > 0
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      disabled={location.availableSlots2Wheeler === 0}
                    >
                      {location.availableSlots2Wheeler > 0 ? 'Book Now' : 'No Slots Available'}
                    </button>
                  </div>
                  
                  <div className="border border-gray-200 rounded-md p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center">
                        <div className="bg-blue-100 w-8 h-8 rounded-full flex items-center justify-center mr-2">
                          <Car size={16} className="text-blue-600" />
                        </div>
                        <span className="font-medium">4-Wheeler</span>
                      </div>
                      <span className={`text-sm font-medium px-2.5 py-0.5 rounded ${
                        location.availableSlots4Wheeler > 0 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {location.availableSlots4Wheeler} / {location.totalSlots4Wheeler} Available
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">Price: ₹{location.pricePerHour4Wheeler}/hour</p>
                    <button
                      onClick={() => handleLocationSelect(location, '4-wheeler')}
                      className={`w-full py-2 px-4 rounded-md text-center ${
                        location.availableSlots4Wheeler > 0
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      disabled={location.availableSlots4Wheeler === 0}
                    >
                      {location.availableSlots4Wheeler > 0 ? 'Book Now' : 'No Slots Available'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">No parking locations found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;