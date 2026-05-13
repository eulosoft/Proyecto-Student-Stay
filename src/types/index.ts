export interface Listing {
  id: string;
  title: string;
  location: string;
  price: number;
  distance: string;
  image: string;
  amenities: string[];
  maxCapacity: number;
  currentTenants: number;
  type: 'room' | 'apartment';
  description?: string;
}

export type View = 'home' | 'details' | 'search' | 'community' | 'list-room' | 'help' | 'profile';

export interface University {
  id: string;
  name: string;
  availableCount: number;
  image: string;
}