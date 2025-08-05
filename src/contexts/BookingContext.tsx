import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

export interface ParkingLocation {
  id: string;
  name: string;
  address: string;
  totalSlots2Wheeler: number;
  totalSlots4Wheeler: number;
  availableSlots2Wheeler: number;
  availableSlots4Wheeler: number;
  pricePerHour2Wheeler: number;
  pricePerHour4Wheeler: number;
}

export interface ParkingSlot {
  id: string;
  locationId: string;
  slotNumber: string;
  vehicleType: '2-wheeler' | '4-wheeler';
  isAvailable: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  locationId: string;
  locationName: string;
  slotId: string;
  slotNumber: string;
  vehicleType: '2-wheeler' | '4-wheeler';
  startTime: string;
  endTime: string;
  duration: number;
  totalAmount: number;
  paymentStatus: 'pending' | 'completed';
  status: 'active' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Report {
  id: string;
  bookingId: string;
  userId: string;
  userName: string;
  locationName: string;
  issueType: string;
  description: string;
  reportTime: string;
  status: 'pending' | 'resolved';
}

interface BookingContextType {
  locations: ParkingLocation[];
  parkingSlots: ParkingSlot[];
  bookings: Booking[];
  reports: Report[];
  selectedLocation: ParkingLocation | null;
  selectedVehicleType: '2-wheeler' | '4-wheeler' | null;
  selectedSlot: ParkingSlot | null;
  parkingDuration: number;
  setSelectedLocation: (location: ParkingLocation | null) => void;
  setSelectedVehicleType: (type: '2-wheeler' | '4-wheeler' | null) => void;
  setSelectedSlot: (slot: ParkingSlot | null) => void;
  setParkingDuration: (hours: number) => void;
  getAvailableSlots: (locationId: string, vehicleType: '2-wheeler' | '4-wheeler') => ParkingSlot[];
  createBooking: (userId: string, userName: string) => Promise<Booking>;
  completePayment: (bookingId: string) => Promise<void>;
  getUserBookings: (userId: string) => Booking[];
  reportIssue: (bookingId: string, userId: string, userName: string, locationName: string, issueType: string, description: string) => Promise<Report>;
  resolveIssue: (reportId: string) => Promise<void>;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

// Mock data
const mockLocations: ParkingLocation[] = [
  {
    id: '1',
    name: 'Ghatkesar Parking',
    address: 'Main Road, Ghatkesar',
    totalSlots2Wheeler: 20,
    totalSlots4Wheeler: 10,
    availableSlots2Wheeler: 15,
    availableSlots4Wheeler: 8,
    pricePerHour2Wheeler: 10,
    pricePerHour4Wheeler: 30
  },
  {
    id: '2',
    name: 'Uppal Parking Zone',
    address: 'Near Metro Station, Uppal',
    totalSlots2Wheeler: 30,
    totalSlots4Wheeler: 15,
    availableSlots2Wheeler: 22,
    availableSlots4Wheeler: 10,
    pricePerHour2Wheeler: 15,
    pricePerHour4Wheeler: 40
  },
  {
    id: '3',
    name: 'Bibinagar Complex',
    address: 'Market Complex, Bibinagar',
    totalSlots2Wheeler: 25,
    totalSlots4Wheeler: 12,
    availableSlots2Wheeler: 18,
    availableSlots4Wheeler: 7,
    pricePerHour2Wheeler: 12,
    pricePerHour4Wheeler: 35
  }
];

// Generate mock parking slots
const generateMockSlots = () => {
  const slots: ParkingSlot[] = [];
  
  mockLocations.forEach(location => {
    // 2-wheeler slots
    for (let i = 1; i <= location.totalSlots2Wheeler; i++) {
      slots.push({
        id: `${location.id}-2w-${i}`,
        locationId: location.id,
        slotNumber: `2W-${i}`,
        vehicleType: '2-wheeler',
        isAvailable: i <= location.availableSlots2Wheeler
      });
    }
    
    // 4-wheeler slots
    for (let i = 1; i <= location.totalSlots4Wheeler; i++) {
      slots.push({
        id: `${location.id}-4w-${i}`,
        locationId: location.id,
        slotNumber: `4W-${i}`,
        vehicleType: '4-wheeler',
        isAvailable: i <= location.availableSlots4Wheeler
      });
    }
  });
  
  return slots;
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [locations, setLocations] = useState<ParkingLocation[]>(mockLocations);
  const [parkingSlots, setParkingSlots] = useState<ParkingSlot[]>(generateMockSlots());
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  
  const [selectedLocation, setSelectedLocation] = useState<ParkingLocation | null>(null);
  const [selectedVehicleType, setSelectedVehicleType] = useState<'2-wheeler' | '4-wheeler' | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);
  const [parkingDuration, setParkingDuration] = useState<number>(1);

  // Load data from localStorage on init
  useEffect(() => {
    const storedBookings = localStorage.getItem('bookings');
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    }
    
    const storedReports = localStorage.getItem('reports');
    if (storedReports) {
      setReports(JSON.parse(storedReports));
    }
  }, []);

  // Save data to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('reports', JSON.stringify(reports));
  }, [reports]);

  const getAvailableSlots = (locationId: string, vehicleType: '2-wheeler' | '4-wheeler') => {
    return parkingSlots.filter(
      slot => slot.locationId === locationId && 
              slot.vehicleType === vehicleType && 
              slot.isAvailable
    );
  };

  const createBooking = async (userId: string, userName: string): Promise<Booking> => {
    if (!selectedLocation || !selectedVehicleType || !selectedSlot) {
      throw new Error('Please select location, vehicle type, and slot');
    }

    const hourlyRate = selectedVehicleType === '2-wheeler' 
      ? selectedLocation.pricePerHour2Wheeler 
      : selectedLocation.pricePerHour4Wheeler;

    const totalAmount = hourlyRate * parkingDuration;
    
    const startTime = new Date();
    const endTime = new Date(startTime.getTime() + parkingDuration * 60 * 60 * 1000);
    
    const newBooking: Booking = {
      id: Date.now().toString(),
      userId,
      userName,
      locationId: selectedLocation.id,
      locationName: selectedLocation.name,
      slotId: selectedSlot.id,
      slotNumber: selectedSlot.slotNumber,
      vehicleType: selectedVehicleType,
      startTime: startTime.toISOString(),
      endTime: endTime.toISOString(),
      duration: parkingDuration,
      totalAmount,
      paymentStatus: 'pending',
      status: 'active',
      createdAt: new Date().toISOString()
    };
    
    // Update the slot availability
    const updatedSlots = parkingSlots.map(slot => 
      slot.id === selectedSlot.id ? { ...slot, isAvailable: false } : slot
    );
    
    setParkingSlots(updatedSlots);
    setBookings(prev => [...prev, newBooking]);
    
    // Update location availability count
    const updatedLocations = locations.map(location => {
      if (location.id === selectedLocation.id) {
        return {
          ...location,
          availableSlots2Wheeler: selectedVehicleType === '2-wheeler' 
            ? location.availableSlots2Wheeler - 1 
            : location.availableSlots2Wheeler,
          availableSlots4Wheeler: selectedVehicleType === '4-wheeler' 
            ? location.availableSlots4Wheeler - 1 
            : location.availableSlots4Wheeler
        };
      }
      return location;
    });
    
    setLocations(updatedLocations);
    
    return newBooking;
  };

  const completePayment = async (bookingId: string): Promise<void> => {
    setBookings(prev => 
      prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, paymentStatus: 'completed' } 
          : booking
      )
    );
  };

  const getUserBookings = (userId: string): Booking[] => {
    return bookings.filter(booking => booking.userId === userId);
  };

  const reportIssue = async (
    bookingId: string, 
    userId: string, 
    userName: string,
    locationName: string,
    issueType: string, 
    description: string
  ): Promise<Report> => {
    const newReport: Report = {
      id: Date.now().toString(),
      bookingId,
      userId,
      userName,
      locationName,
      issueType,
      description,
      reportTime: new Date().toISOString(),
      status: 'pending'
    };
    
    setReports(prev => [...prev, newReport]);
    return newReport;
  };

  const resolveIssue = async (reportId: string): Promise<void> => {
    setReports(prev => 
      prev.map(report => 
        report.id === reportId 
          ? { ...report, status: 'resolved' } 
          : report
      )
    );
  };

  return (
    <BookingContext.Provider value={{
      locations,
      parkingSlots,
      bookings,
      reports,
      selectedLocation,
      selectedVehicleType,
      selectedSlot,
      parkingDuration,
      setSelectedLocation,
      setSelectedVehicleType,
      setSelectedSlot,
      setParkingDuration,
      getAvailableSlots,
      createBooking,
      completePayment,
      getUserBookings,
      reportIssue,
      resolveIssue
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}