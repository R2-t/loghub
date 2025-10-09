import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import {colors, spacing, typography} from "@/constants/theme";
import {DestinationWithItems} from "@/types/trip.types";
import {DestinationItem} from "@/components/trip/destination-item";

interface PlacesListProps {
    destinations: DestinationWithItems[];
    onAddPlace?: () => void;
}

export const PlacesList: React.FC<PlacesListProps> = ({ destinations, onAddPlace }) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.header}>
                <Text style={styles.chevron}>›</Text>
                <Text style={styles.title}>Places to visit</Text>
            </TouchableOpacity>

            <FlatList
                data={destinations}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No places added yet</Text>
                }
                renderItem={({ item }) => <DestinationItem destination={item} />}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: spacing.lg,
        paddingTop: spacing.xl,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    chevron: {
        fontSize: 32,
        color: colors.black,
        marginRight: spacing.sm,
    },
    title: {
        ...typography.h2,
    },
    emptyText: {
        fontSize: 14,
        color: colors.gray400,
        fontStyle: 'italic',
        textAlign: 'center',
        paddingVertical: spacing.xxl,
    },
});