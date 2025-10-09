import {supabase} from "@/lib/supabase";
import {Destination, DestinationInsert, DestinationUpdate, DestinationWithItems} from "@/types/trip.types";

export const destinationsAPI = {
    async getDestinationsByTrip(tripId: string): Promise<Destination[]> {
        const { data, error } = await supabase
            .from('trip_destinations')
            .select('*')
            .eq('trip_id', tripId)
            .order('order_index');

        if (error) throw error;
        return data;
    },

    async getDestinationWithItems(destinationId: string): Promise<DestinationWithItems> {
        const { data, error } = await supabase
            .from('trip_destinations')
            .select(`
        *,
        trip_itinerary_items (*)
      `)
            .eq('id', destinationId)
            .single();

        if (error) throw error;
        return data as DestinationWithItems;
    },

    async createDestination(destinationData: DestinationInsert): Promise<Destination> {
        const { data, error } = await supabase
            .from('trip_destinations')
            .insert(destinationData)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async updateDestination(
        destinationId: string,
        updates: DestinationUpdate
    ): Promise<Destination> {
        const { data, error } = await supabase
            .from('trip_destinations')
            .update(updates)
            .eq('id', destinationId)
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    async deleteDestination(destinationId: string): Promise<void> {
        const { error } = await supabase
            .from('trip_destinations')
            .delete()
            .eq('id', destinationId);

        if (error) throw error;
    },

    async reorderDestinations(
        destinationUpdates: { id: string; order_index: number }[]
    ): Promise<void> {
        const promises = destinationUpdates.map(({ id, order_index }) =>
            supabase
                .from('trip_destinations')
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