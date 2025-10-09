import {useAppSelector} from "@/store/hooks";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import HeaderImage from "@/components/trip/header-image";
import {TitleCard} from "@/components/trip/title-card";
import {ScrollView, StyleSheet, Text, TouchableOpacity} from "react-native";
import {PlacesList} from "@/components/trip/place-list";
import {colors, spacing} from "@/constants/theme";

const TripDetailScreen: React.FC = () => {
    const {currentTrip} = useAppSelector((state) => state.trip)

    const onShare = () => {}
    const onAddPlace = () => {}


    return (
        <SafeAreaProvider>
        <SafeAreaView style={styles.container}>

            <ScrollView style={styles.content}>
                <HeaderImage imageUrl={currentTrip?.cover_image_url || ""} />

                <TitleCard
                    title={currentTrip?.title || ""}
                    startDate={currentTrip?.start_date || ""}
                    endDate={currentTrip?.end_date || ""}
                    onShare={onShare}
                />

                <PlacesList
                    destinations={currentTrip?.trip_destinations || []}
                    onAddPlace={onAddPlace}
                />
            </ScrollView>

            <TouchableOpacity style={styles.fab} onPress={onAddPlace}>
                <Text style={styles.fabIcon}>+</Text>
            </TouchableOpacity>
        </SafeAreaView>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.gray200,
    },
    content: {
        flex: 1,
        backgroundColor: colors.white,
    },
    fab: {
        position: 'absolute',
        bottom: spacing.xl,
        right: spacing.xl,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.black,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fabIcon: {
        fontSize: 28,
        color: colors.white,
        fontWeight: '300',
    },
});

export default TripDetailScreen;