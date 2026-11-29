// Core Frontend Interfaces for Make You Kashi Trip

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: string[] | string;
}

export interface Package {
  _id: string;
  name: string;
  slug: string;
  tagline?: string;
  duration: string;
  destinations: string[];
  price: number;
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  images: string[];
  featured: boolean;
  category: string;
  type: string;
  overview?: string;
  highlights?: string[];
  pickupDrop?: string;
  bestTimeToVisit?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Booking {
  _id: string;
  bookingId: string;
  packageId: string | Package;
  packageName: string;
  name: string;
  email: string;
  phone: string;
  travelDateFrom: string;
  travelDateTo: string;
  guests: number;
  guestType: 'Solo Pilgrim' | 'Family / Group' | 'Senior Citizens' | 'Couples';
  pricePerPerson: number;
  totalPrice: number;
  specialRequests?: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt?: string;
  updatedAt?: string;
}

export interface Inquiry {
  _id: string;
  inquiryId?: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  packageInterest?: string;
  status: 'New' | 'Contacted' | 'Closed';
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role?: string;
}

