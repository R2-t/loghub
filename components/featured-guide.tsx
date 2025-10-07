import {StyleSheet, View, Image, Text} from "react-native";
import React from "react";

export interface FeaturedGuideProps {
    image: string;
    title: string;
    description: string;
    author: string;
    views: string;
}

const FeaturedGuide: React.FC<FeaturedGuideProps> = ({ image, title, description, author, views }) => (
    <View style={styles.guideCard}>
        <Image source={{ uri: image }} style={styles.guideImage} />
        <Text style={styles.guideTitle}>{title}</Text>
        <Text style={styles.guideDescription}>{description}</Text>
        <View style={styles.guideFooter}>
            <View style={styles.authorContainer}>
                <View style={styles.authorAvatar} />
                <Text style={styles.authorName}>{author}</Text>
            </View>
            <Text style={styles.views}>{views} views</Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    guideCard: {
        width: 320,
        marginRight: 16,
    },
    guideImage: {
        width: '100%',
        height: 200,
        borderRadius: 16,
        backgroundColor: '#e0e0e0',
    },
    guideTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1a1a1a',
        marginTop: 12,
    },
    guideDescription: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    guideFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    authorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    authorAvatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#ddd',
        marginRight: 8,
    },
    authorName: {
        fontSize: 14,
        color: '#333',
    },
    views: {
        fontSize: 14,
        color: '#999',
    }
})

export default FeaturedGuide;