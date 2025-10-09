import {supabase} from "@/lib/supabase";
import {Trip, TripInsert, TripUpdate, TripWithRelations} from "@/types/trip.types";


export const tripsApi = {
    async getTrips(): Promise<TripWithRelations[]> {
        const { data, error } = await supabase
            .from('trips')
            .select(`
        *,
        trip_destinations (
          *,
          trip_itinerary_items (*)
        )
      `)
            .order('start_date', { ascending: false });

        if (error) throw error;
        return data as TripWithRelations[];
    },

    async getTripById(tripId: string): Promise<TripWithRelations> {
        const { data, error } = await supabase
            .from('trips')
            .select(`
        *,
        trip_destinations (
          *,
          trip_itinerary_items (*)
        )
      `)
            .eq('id', tripId)
            .single();

        if (error) throw error;
        return data as TripWithRelations;
    },

    async createTrip(tripData: TripInsert): Promise<Trip> {
        const { data, error } = await supabase
            .from('trips')
            .insert(tripData)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateTrip(tripId: string, updates: TripUpdate): Promise<Trip> {
        const { data, error } = await supabase
            .from('trips')
            .update(updates)
            .eq('id', tripId)
            .select()
            .single();

        if (error) throw error;
        return data as Trip;
    },

    async deleteTrip(tripId: string): Promise<Trip> {
        const { data, error } = await supabase
            .from('trips')
            .delete()
            .eq('id', tripId)
            .select()
            .single();

        if (error) throw error;
        return data as Trip
    },

    async getPublicTrips(): Promise<Trip[]> {
        const { data, error } = await supabase
            .from('trips')
            .select('*')
            .eq('is_public', true)
            .order('created_at', { ascending: false })
            .limit(20);

        if (error) throw error;
        return data;
    },

    async getUserTrips(
        userId: string,
    ): Promise<TripWithRelations[]> {

        const {data, error} = await supabase.from('trips')
            .select(`
            *,
            trip_destinations (
              *,
              trip_itinerary_items(*)
            )
            `)
            .eq("is_public", true)
            .eq("user_id", userId)
            .order("start_date", {ascending: true});

        if (error) throw error;

        return data
    },

    /**
     * Get only public trips from other users (excluding current user's trips)
     * @param currentUserId - The current user's ID to exclude their trips
     */
    async getPublicTripsFromOthers(currentUserId: string): Promise<Trip[]> {
        const { data, error } = await supabase
            .from('trips')
            .select('*')
            .eq('is_public', true)
            .neq('user_id', currentUserId)
            .order('created_at', { ascending: false })
            .limit(20);

        if (error) throw error;
        return data;
    },

    /**
     * Search trips (user's own + public trips if specified)
     * @param userId - Current user ID
     * @param searchTerm - Search term for title or description
     * @param includePublic - Whether to include public trips from others
     */
    async searchTrips(
        userId: string,
        searchTerm: string,
        includePublic: boolean = true
    ): Promise<Trip[]> {
        let query = supabase
            .from('trips')
            .select('*')
            .ilike('title', `%${searchTerm}%`);

        if (includePublic) {
            query = query.or(`user_id.eq.${userId},is_public.eq.true`);
        } else {
            query = query.eq('user_id', userId);
        }

        const { data, error } = await query.order('start_date', { ascending: false });

        if (error) throw error;
        return data;
    },
}
