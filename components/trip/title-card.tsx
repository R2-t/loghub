import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {borderRadius, colors, spacing, typography} from "@/constants/theme";

interface TitleCardProps {
    title: string;
    startDate: string;
    endDate: string;
    onSave?: () => void;
    onShare?: () => void;
    onMore?: () => void;
}

export const TitleCard: React.FC<TitleCardProps> = ({
                                                        title,
                                                        startDate,
                                                        endDate,
                                                        onSave,
                                                        onShare,
                                                        onMore
                                                    }) => {
    const formatDateRange = (start: string, end: string) => {
        const startDate = new Date(start);
        const endDate = new Date(end);
        return `${startDate.getMonth() + 1}/${startDate.getDate()} - ${endDate.getMonth() + 1}/${endDate.getDate()}`;
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.dateRow}>
                <Text style={styles.dateIcon}>📅</Text>
                <Text style={styles.dateText}>{formatDateRange(startDate, endDate)}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        borderTopLeftRadius: borderRadius.xl,
        borderTopRightRadius: borderRadius.xl,
        marginTop: -20,
        padding: spacing.xl,
        paddingBottom: spacing.lg,
    },
    title: {
        ...typography.h1,
        marginBottom: spacing.lg,
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    dateIcon: {
        fontSize: 18,
    },
    dateText: {
        ...typography.body,
        flex: 1,
    },
    actionButtons: {
        flexDirection: 'row',
        gap: spacing.sm,
        alignItems: 'center',
    },
    saveButton: {
        width: 40,
        height: 40,
        borderRadius: borderRadius.lg,
        backgroundColor: colors.gray300,
        justifyContent: 'center',
        alignItems: 'center',
    },
    saveIcon: {
        fontSize: 18,
    },
    shareButton: {
        backgroundColor: colors.black,
        paddingHorizontal: spacing.xl,
        paddingVertical: 10,
        borderRadius: borderRadius.lg,
    },
    shareText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '600',
    },
    moreButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    moreIcon: {
        fontSize: 24,
        color: colors.gray500,
    },
});