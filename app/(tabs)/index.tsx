import {FlatList, Pressable, ScrollView, View, Text, StyleSheet} from "react-native";
import FeaturedGuide, {FeaturedGuideProps} from "@/components/featured-guide";
import WeekendTrip, {WeekendTripProps} from "@/components/weekend-trip";
import PopularDestination, {PopularDestinationProps} from "@/components/popular-destination";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";

interface FeaturedGuideData extends FeaturedGuideProps {
    id: string;
}

interface WeekendTripData extends WeekendTripProps {
    id: string;
}

interface PopularDestinationData extends PopularDestinationProps {
    id: string;
}

// Sample data
const featuredGuidesData: FeaturedGuideData[] = [
    {
        id: '1',
        image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400',
        title: 'Scotland Guide',
        description: 'Visited Scotland for 6 days in May 2025',
        author: 'Charlotte',
        views: '76',
    },
    {
        id: '2',
        image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=400',
        title: 'Brescia in half a day',
        description: 'Brescia is a city where history and charm intertwine',
        author: 'Simone',
        views: '82',
    },
];

const weekendTripsData: WeekendTripData[] = [
    {
        id: '1',
        image: 'https://images.unsplash.com/photo-1568737485-d6d327838fdf?w=400',
        title: 'Villa de Leyva',
    },
    {
        id: '2',
        image: 'https://images.unsplash.com/photo-1568632234157-ce7aecd03d0d?w=400',
        title: 'Bogota',
    },
    {
        id: '3',
        image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=400',
        title: 'Medellín',
    },
];

const popularDestinationsData: PopularDestinationData[] = [
    {
        id: '1',
        image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=300',
        title: 'example'
    },
    {
        id: '2',
        image: 'https://images.unsplash.com/photo-1490644658840-3f2e3f8c5625?w=300',
        title: 'example'
    },
    {
        id: '3',
        image: 'https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=300',
        title: 'example'
    },
];

export default function App() {
    const renderFeaturedGuide = ({ item }: { item: FeaturedGuideData }) => (
        <FeaturedGuide
            image={item.image}
            title={item.title}
            description={item.description}
            author={item.author}
            views={item.views}
        />
    );

    const renderWeekendTrip = ({ item }: { item: WeekendTripData }) => (
        <WeekendTrip image={item.image} title={item.title} />
    );

    const renderPopularDestination = ({ item }: { item: PopularDestinationData }) => (
        <PopularDestination image={item.image} title={item.title}/>
    );

    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <SafeAreaView style={styles.container}>

                    {/* Featured Guides */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Featured guides from users</Text>
                        <FlatList
                            data={featuredGuidesData}
                            renderItem={renderFeaturedGuide}
                            keyExtractor={(item) => item.id}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.flatListContent}
                        />
                    </View>

                    {/* Weekend Trips */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Weekend trips</Text>
                        <FlatList
                            data={weekendTripsData}
                            renderItem={renderWeekendTrip}
                            keyExtractor={(item) => item.id}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.flatListContent}
                        />
                    </View>

                    {/* Popular Destinations */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Popular destinations</Text>
                        <FlatList
                            data={popularDestinationsData}
                            renderItem={renderPopularDestination}
                            keyExtractor={(item) => item.id}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.flatListContent}
                        />
                    </View>

            </SafeAreaView>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    section: {
        marginTop: 24,
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1a1a1a',
        marginBottom: 16,
        paddingHorizontal: 20,
    },
    flatListContent: {
        paddingHorizontal: 20,
    },
})