import {TouchableOpacity, View, Text, StyleSheet} from "react-native";
import {colors, spacing} from "@/constants/theme";

interface TabBarProps {
    selectedTab: 'overview' | 'itinerary' | 'budget';
    onTabChange: (tab: 'overview' | 'itinerary' | 'budget') => void;
}

const TabBar: React.FC<TabBarProps> = ({ selectedTab, onTabChange }) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.tab, selectedTab === 'overview' && styles.activeTab]}
                onPress={() => onTabChange('overview')}
            >
                <Text style={[styles.tabText, selectedTab === 'overview' && styles.activeTabText]}>
                    Overview
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.tab, selectedTab === 'itinerary' && styles.activeTab]}
                onPress={() => onTabChange('itinerary')}
            >
                <Text style={[styles.tabText, selectedTab === 'itinerary' && styles.activeTabText]}>
                    Itinerary
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.tab, selectedTab === 'budget' && styles.activeTab]}
                onPress={() => onTabChange('budget')}
            >
                <Text style={[styles.tabText, selectedTab === 'budget' && styles.activeTabText]}>
                    $
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        paddingHorizontal: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: colors.gray300,
    },
    tab: {
        paddingVertical: spacing.lg,
        paddingHorizontal: spacing.lg,
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    activeTab: {
        borderBottomColor: colors.primary,
    },
    tabText: {
        fontSize: 16,
        color: colors.gray500,
    },
    activeTabText: {
        color: colors.primary,
        fontWeight: '600',
    },
    menuButton: {
        marginLeft: 'auto',
        paddingVertical: spacing.lg,
        paddingHorizontal: spacing.lg,
    },
    menuIcon: {
        fontSize: 20,
        color: colors.gray500,
    },
})

export default TabBar;