import React from "react";
import {Pressable, View, Image, Text, TouchableOpacity, StyleSheet} from "react-native";
import {MoreVertical} from "lucide-react-native";

export interface TripProps {
    id: string;
    image: string;
    title: string;
    dates: string;
    places: number;
    icon: string;
    onMenuPress: () => void;
}

const TripCard: React.FC<TripProps> = ({ image, title, dates, places, icon, onMenuPress }) => (
    <Pressable style={styles.tripCard}>
        <View style={styles.tripImageContainer}>
            {image ? (
                <Image source={{ uri: image }} style={styles.tripImage} />
            ) : (
                <View style={styles.tripImagePlaceholder} />
            )}
        </View>
        <View style={styles.tripInfo}>
            <Text style={styles.tripTitle}>{title}</Text>
            <View style={styles.tripMeta}>
                <View style={styles.iconBadge}>
                    <Text style={styles.iconText}>{icon}</Text>
                </View>
                <Text style={styles.tripDetails}>
                    {dates} • {places} {places === 1 ? 'place' : 'places'}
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