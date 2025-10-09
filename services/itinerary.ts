import {supabase} from "@/lib/supabase";
import {
    ItineraryItem,
    ItineraryItemInsert,
    ItineraryItemUpdate,
    ItineraryItemWithDestination
} from "@/types/trip.types";

export const itineraryAPI = {
    async getItineraryItems(
        tripId: string,
        destinationId?: string
    ): Promise<ItineraryItemWithDestination[]> {
        let query = supabase
            .from('trip_itinerary_items')
            .select('*, trip_destinations(*)')
            .eq('trip_id', tripId);

        if (destinationId) {
            query = query.eq('destination_id', destinationId);
        }

        const { data, error } = await query
            .order('scheduled_date', { ascending: true })
            .order('start_time', { ascending: true });

        if (error) throw error;
        return data as ItineraryItemWithDestination[];
    },

    async createItineraryItem(itemData: ItineraryItemInsert): Promise<ItineraryItem> {
        const { data, error } = await supabase
            .from('trip_itinerary_items')
            .insert(itemData)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateItineraryItem(
        itemId: string,
        updates: ItineraryItemUpdate
    ): Promise<ItineraryItem> {
        const { data, error } = await supabase
            .from('trip_itinerary_items')
            .update(updates)
            .eq('id', itemId)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async deleteItineraryItem(itemId: string): Promise<void> {
        const { error } = await supabase
            .from('trip_itinerary_items')
            .delete()
            .eq('id', itemId);

        if (error) throw error;
    },

    async getItemsByDate(
        tripId: string,
        date: string
    ): Promise<ItineraryItemWithDestination[]> {
        const { data, error } = await supabase
            .from('trip_itinerary_items')
            .select('*, trip_destinations(*)')
            .eq('trip_id', tripId)
            .eq('scheduled_date', date)
            .order('start_time', { ascending: true });

        if (error) throw error;
        return data as ItineraryItemWithDestination[];
    },

    async toggleBookingStatus(itemId: string): Promise<ItineraryItem> {
        // First get current status
        const { data: currentItem, error: fetchError } = await supabase
            .from('trip_itinerary_items')
            .select('is_booked')
            .eq('id', itemId)
            .single();

        if (fetchError) throw fetchError;

        // Toggle the status
        const { data, error } = await supabase
            .from('trip_itinerary_items')
            .update({ is_booked: !currentItem.is_booked })
            .eq('id', itemId)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async reorderItems(
        itemUpdates: { id: string; order_index: number }[]
    ): Promise<void> {
        const promises = itemUpdates.map(({ id, order_index }) =>
            supabase
                .from('trip_itinerary_items')
                .update({ order_index })
                .eq('id', id)
        );

        const results = await Promise.all(promises);
        const errors = results.filter(r => r.error);

        if (errors.length > 0) {
            throw errors[0].error;
        }
    },
};