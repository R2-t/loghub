import {FlatList, TouchableOpacity, View, Text, StyleSheet, Modal, Pressable} from "react-native";
import {useState} from "react";
import {ArrowUpDown, Edit, MoreVertical, Share2, Trash2} from "lucide-react-native";
import TripCard, {TripProps} from "@/components/trip-card-profile";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";

// Sample data
const tripsData: TripProps[] = [
    {
        id: '1',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400',
        title: 'Example trip plan',
        dates: 'Sep 21 - 24',
        places: 33,
        icon: 'S',
        onMenuPress: () => {}
    },
    {
        id: '2',
        image: '',
        title: 'Trip to Bogota',
        dates: 'Sep 1 - 6',
        places: 1,
        icon: 'S',
        onMenuPress: () => {}
    },
];

export default function Profile() {
    const [activeTab, setActiveTab] = useState<'trips' | 'guides'>('trips');
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedTrip, setSelectedTrip] = useState<TripProps | null>(null);

    const handleMenuPress = (trip: TripProps) => {
        setSelectedTrip(trip);
        setModalVisible(true);
    };

    const handleShare = () => {
        console.log('Share trip:', selectedTrip?.title);
        setModalVisible(false);
    };

    const handleEdit = () => {
        console.log('Edit trip:', selectedTrip?.title);
        setModalVisible(false);
    };

    const handleDelete = () => {
        console.log('Delete trip:', selectedTrip?.title);
        setModalVisible(false);
    };

    const renderTrip = ({ item }: { item: TripProps }) => <TripCard {...item} onMenuPress={() => handleMenuPress(item)}/>;

    return (
        <SafeAreaView style={styles.container}>
            {/* Static Header */}
            <View style={styles.header}>
                {/* More Options */}
                <TouchableOpacity style={styles.headerMore}>
                    <MoreVertical size={24} color="#333" />
                </TouchableOpacity>

                {/* Profile Picture */}
                <View style={styles.profilePictureContainer}>
                    <View style={styles.profilePicturePlaceholder}>
                        <Text style={styles.profileIcon}>👤</Text>
                    </View>
                    <Text style={styles.addPhotoText}>Add profile{'\n'}picture</Text>
                    <TouchableOpacity style={styles.editButton}>
                        <Edit size={18} color="#333" />
                    </TouchableOpacity>
                </View>

                {/* User Info */}
                <Text style={styles.userName}>Santiago Torres</Text>
                <Text style={styles.userHandle}>@santiago649</Text>

                {/* Stats */}
                <View style={styles.stats}>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>0</Text>
                        <Text style={styles.statLabel}>FOLLOWERS</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>0</Text>
                        <Text style={styles.statLabel}>FOLLOWING</Text>
                    </View>
                </View>
            </View>

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'trips' && styles.activeTab]}
                    onPress={() => setActiveTab('trips')}
                >
                    <Text style={[styles.tabText, activeTab === 'trips' && styles.activeTabText]}>
                        Trips
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'guides' && styles.activeTab]}
                    onPress={() => setActiveTab('guides')}
                >
                    <Text style={[styles.tabText, activeTab === 'guides' && styles.activeTabText]}>
                        Guides
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.sortButton}>
                    <ArrowUpDown size={20} color="#666" />
                    <Text style={styles.sortText}>Sort</Text>
                </TouchableOpacity>
            </View>

            {/* Scrollable Content */}
            <FlatList
                data={activeTab === 'trips' ? tripsData : []}
                renderItem={renderTrip}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No {activeTab} yet</Text>
                    </View>
                }
            />
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setModalVisible(false)}
                >
                    <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
                        <View style={styles.modalHandle} />

                        <TouchableOpacity style={styles.modalOption} onPress={handleShare}>
                            <Share2 size={24} color="#333" />
                            <Text style={styles.modalOptionText}>Share</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.modalOption} onPress={handleEdit}>
                            <Edit size={24} color="#333" />
                            <Text style={styles.modalOptionText}>Edit</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.modalOption} onPress={handleDelete}>
                            <Trash2 size={24} color="#FF3B30" />
                            <Text style={[styles.modalOptionText, styles.deleteText]}>Delete</Text>
                        </TouchableOpacity>
                    </Pressable>
                </Pressable>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        backgroundColor: '#fff',
        paddingBottom: 20,
        alignItems: 'center',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    headerMore: {
        position: 'absolute',
        top: 60,
        right: 20,
    },
    profilePictureContainer: {
        marginTop: 20,
        alignItems: 'center',
        position: 'relative',
    },
    profilePicturePlaceholder: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#E0E0E0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileIcon: {
        fontSize: 50,
    },
    addPhotoText: {
        position: 'absolute',
        fontSize: 13,
        color: '#666',
        fontWeight: '500',
        textAlign: 'center',
        top: 35,
    },
    editButton: {
        position: 'absolute',
        bottom: 0,
        right: -10,
        backgroundColor: '#fff',
        borderRadius: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E0E0E0',
    },
    userName: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1a1a1a',
        marginTop: 16,
    },
    userHandle: {
        fontSize: 16,
        color: '#666',
        marginTop: 4,
    },
    stats: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 40,
    },
    statItem: {
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1a1a1a',
    },
    statLabel: {
        fontSize: 12,
        color: '#999',
        fontWeight: '600',
        marginTop: 4,
        letterSpacing: 0.5,
    },
    tabsContainer: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingTop: 16,
        alignItems: 'center',
    },
    tab: {
        paddingVertical: 12,
        paddingHorizontal: 4,
        marginRight: 32,
    },
    activeTab: {
        borderBottomWidth: 3,
        borderBottomColor: '#FF5742',
    },
    tabText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#999',
    },
    activeTabText: {
        color: '#FF5742',
    },
    sortButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 'auto',
        gap: 4,
    },
    sortText: {
        fontSize: 16,
        color: '#666',
        fontWeight: '500',
    },
    listContent: {
        padding: 16,
        paddingBottom: 100,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingTop: 8,
        paddingBottom: 40,
        paddingHorizontal: 0,
    },
    modalHandle: {
        width: 40,
        height: 4,
        backgroundColor: '#D1D1D6',
        borderRadius: 2,
        alignSelf: 'center',
        marginBottom: 20,
    },
    modalOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 24,
    },
    modalOptionText: {
        fontSize: 18,
        color: '#333',
        marginLeft: 16,
        fontWeight: '500',
    },
    deleteText: {
        color: '#FF3B30',
    },
})