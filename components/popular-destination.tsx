import {Text, Image, StyleSheet, Pressable, View} from "react-native";

export interface PopularDestinationProps {
    image: string;
    title: string;
}

const PopularDestination: React.FC<PopularDestinationProps> = ({ image, title }) => (
    <Pressable style={styles.destinationCard}>
        <Image source={{ uri: image }} style={styles.destinationImage} />
        <View style={styles.destinationOverlay}>
            <Text style={styles.destinationTitle}>{title}</Text>
        </View>
    </Pressable>
)

const styles = StyleSheet.create({
    destinationCard: {
        width: 150,
        height: 120,
        marginRight: 12,
        borderRadius: 12,
        overflow: 'hidden',
    },
    destinationImage: {
        width: '100%',
        height: '100%',
        backgroundColor: '#e0e0e0',
    },
    destinationOverlay: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: 'rgba(0,0,0,0.2)'
    },
    destinationTitle: {
        fontSize: 15,
        color: '#fff'
    }
})

export default PopularDestination;