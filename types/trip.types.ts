// Extract table types using the helper types
import {Database} from "@/types/database.types";

export type Trip = Database['public']['Tables']['trips']['Row'];
export type TripInsert = Database['public']['Tables']['trips']['Insert'];
export type TripUpdate = Database['public']['Tables']['trips']['Update'];

export type Destination = Database['public']['Tables']['trip_destinations']['Row'];
export type DestinationInsert = Database['public']['Tables']['trip_destinations']['Insert'];
export type DestinationUpdate = Database['public']['Tables']['trip_destinations']['Update'];

export type ItineraryItem = Database['public']['Tables']['trip_itinerary_items']['Row'];
export type ItineraryItemInsert = Database['public']['Tables']['trip_itinerary_items']['Insert'];
export type ItineraryItemUpdate = Database['public']['Tables']['trip_itinerary_items']['Update'];

// Helper types for JSONB fields
export interface AccommodationInfo {
    hotel_name?: string;
    check_in?: string;
    check_out?: string;
    confirmation?: string;
    address?: string;
    phone?: string;
    [key: string]: any;
}

export interface TransportationInfo {
    type?: 'flight' | 'train' | 'car' | 'bus' | 'other';
    flight?: string;
    train?: string;
    car_rental?: string;
    departure?: string;
    arrival?: string;
    [key: string]: any;
}

// Extended types with relations
export interface TripWithRelations extends Trip {
    trip_destinations?: DestinationWithItems[];
}

export interface DestinationWithItems extends Destination {
    trip_itinerary_items?: ItineraryItem[];
}

export interface ItineraryItemWithDestination extends ItineraryItem {
    trip_destinations?: Destination;
}
