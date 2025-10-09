import React from "react";
import {Pressable, View, Image, Text, TouchableOpacity, StyleSheet} from "react-native";
import {MoreVertical} from "lucide-react-native";
import {TripWithRelations} from "@/types/trip.types";

export interface TripProps extends TripWithRelations {
    onMenuPress: () => void;
    onPress: () => void;
}

const TripCard: React.FC<TripProps> = ({ cover_image_url, title, start_date, end_date, created_at, total_budget, id, onMenuPress, onPress }) => (
    <Pressable style={styles.tripCard} onPress={onPress}>
        <View style={styles.tripImageContainer}>
            {cover_image_url ? (
                <Image source={{ uri: cover_image_url }} style={styles.tripImage} />
            ) : (
                <View style={styles.tripImagePlaceholder} />
            )}
        </View>
        <View style={styles.tripInfo}>
            <Text style={styles.tripTitle}>{title}</Text>
            <View style={styles.tripMeta}>
                <Text style={styles.tripDetails}>
                    {start_date} - {end_date}
                </Text>
            </View>
        </View>
        <TouchableOpacity style={styles.moreButton} onPress={onMenuPress}>
            <MoreVertical size={20} color="#666" />
        </TouchableOpacity>
    </Pressable>
);

const styles = StyleSheet.create({
    tripCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        alignItems: 'center',
    },
    tripImageContainer: {
        width: 80,
        height: 80,
        borderRadius: 8,
        overflow: 'hidden',
        marginRight: 12,
    },
    tripImage: {
        width: '100%',
        height: '100%',
    },
    tripImagePlaceholder: {
        width: '100%',
        height: '100%',
        backgroundColor: '#E0E0E0',
    },
    tripInfo: {
        flex: 1,
    },
    tripTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1a1a1a',
        marginBottom: 6,
    },
    tripMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBadge: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#E0E0E0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    iconText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#666',
    },
    tripDetails: {
        fontSize: 14,
        color: '#666',
    },
    moreButton: {
        padding: 8,
    },
})

export default TripCard;