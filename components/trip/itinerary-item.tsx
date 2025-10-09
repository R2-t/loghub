import {StyleSheet, View, Text, TouchableOpacity} from "react-native";
import {ItineraryItem} from "@/types/trip.types";
import {borderRadius, colors, spacing} from "@/constants/theme";

interface ItineraryItemProps {
    item: ItineraryItem;
    onPress?: () => void;
}

export const ItineraryItemComponent: React.FC<ItineraryItemProps> = ({ item, onPress }) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <Text style={styles.bullet}>•</Text>
            <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>
                {item.location_name && (
                    <Text style={styles.location}>{item.location_name}</Text>
                )}
                {item.start_time && (
                    <Text style={styles.time}>
                        {item.start_time}
                        {item.end_time && ` - ${item.end_time}`}
                    </Text>
                )}
            </View>
            {item.is_booked && (
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>✓</Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: spacing.md,
        paddingVertical: spacing.xs,
    },
    bullet: {
        fontSize: 16,
        color: colors.gray500,
        marginRight: spacing.sm,
        marginTop: 2,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 14,
        color: colors.gray600,
        marginBottom: 2,
    },
    location: {
        fontSize: 12,
        color: colors.gray400,
        marginTop: 2,
    },
    time: {
        fontSize: 12,
        color: colors.gray500,
        marginTop: 2,
    },
    badge: {
        width: 20,
        height: 20,
        borderRadius: borderRadius.sm,
        backgroundColor: colors.green,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: spacing.sm,
    },
    badgeText: {
        color: colors.white,
        fontSize: 12,
        fontWeight: 'bold',
    },
});