import {View, Image, StyleSheet} from "react-native";

interface HeaderImageProps {
    imageUrl?: string;
}

const HeaderImage: React.FC<HeaderImageProps> = ({
                                                     imageUrl,
                                                 }) => {
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: imageUrl || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800' }}
                style={styles.image}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 200,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
})

export default HeaderImage;