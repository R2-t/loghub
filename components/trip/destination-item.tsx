import {StyleSheet, Text, FlatList, TouchableOpacity, View} from "react-native";
import {DestinationWithItems} from "@/types/trip.types";
import {spacing, typography} from "@/constants/theme";
import {ItineraryItemComponent} from "@/components/trip/itinerary-item";

interface DestinationItemProps {
    destination: DestinationWithItems;
    onPress?: () => void;
}

export const DestinationItem: React.FC<DestinationItemProps> = ({ destination, onPress }) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={onPress}>
                <Text style={styles.name}>{destination.destination_name}</Text>
                {destination.city && destination.country && (
                    <Text style={styles.location}>
                        {destination.city}, {destination.country}
                    </Text>
                )}
                {destination.arrival_date && destination.departure_date && (
                    <Text style={styles.dates}>
                        {new Date(destination.arrival_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(destination.departure_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </Text>
                )}
            </TouchableOpacity>
            {destination.trip_itinerary_items && destination.trip_itinerary_items.length > 0 && (
                <FlatList
                    data={destination.trip_itinerary_items}
                    keyExtractor={(item) => item.id}
                    scrollEnabled={false}
                    style={styles.itemsList}
                    renderItem={({ item }) => <ItineraryItemComponent item={item} />}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.xl,
        paddingLeft: spacing.lg,
    },
    name: {
        ...typography.h3,
        marginBottom: spacing.xs,
    },
    location: {
        ...typography.bodySmall,
        marginBottom: spacing.xs,
    },
    dates: {
        ...typography.caption,
        fontSize: 13,
        marginBottom: spacing.md,
    },
    itemsList: {
        paddingLeft: spacing.sm,
        marginTop: spacing.sm,
    },
});
