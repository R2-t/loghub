import {Image, View, Text, StyleSheet, Pressable} from "react-native";

export interface WeekendTripProps {
    image: string;
    title: string;
}

const WeekendTrip: React.FC<WeekendTripProps> = ({ image, title }) => (
    <Pressable style={styles.tripCard}>
        <Image source={{ uri: image }} style={styles.tripImage} />
        <View style={styles.tripOverlay}>
            <Text style={styles.tripTitle}>{title}</Text>
        </View>
    </Pressable>
);

const styles = StyleSheet.create({
    tripCard: {
        width: 200,
        height: 260,
        marginRight: 12,
        borderRadius: 16,
        overflow: 'hidden',
    },
    tripImage: {
        width: '100%',
        height: '100%',
        backgroundColor: '#e0e0e0',
    },
    tripOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    tripTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#fff',
    }
})

export default WeekendTrip;