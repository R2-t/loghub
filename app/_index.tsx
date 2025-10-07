import { Image } from 'expo-image';
import {Platform, StyleSheet, View, Text, ImageBackground, Pressable} from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import {rgbaColor} from "react-native-reanimated/lib/typescript/Colors";

export default function App() {
  return <View style={style.container}>
    <ImageBackground source={require("@/assets/images/partial-react-logo.png")} resizeMode="cover" style={style.image}>
      <Text style={style.text}>Hello world</Text>
      <Link href={"/explore"} style={style.link} asChild>
        <Pressable style={style.button}>
          <Text style={style.buttonText}>Explore</Text>
        </Pressable>
      </Link>
      <Link href={"/menu"} style={style.link} asChild>
        <Pressable style={style.button}>
          <Text style={style.buttonText}>menu</Text>
        </Pressable>
      </Link>
    </ImageBackground>
  </View>
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
  },
  text: {
    textAlign: "center"
  },
  image: {
    width: "100%",
    height: "100%",
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center"
  },
  link: {
    marginHorizontal: "auto",
    marginTop: 120
  },
  button: {
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    padding: 6
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold"
  }
})

//export default function HomeScreen() {
//  return (
//    <ParallaxScrollView
//      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
//      headerImage={
//        <Image
//          source={require('@/assets/images/partial-react-logo.png')}
//          style={styles.reactLogo}
//        />
//      }>
//      <ThemedView style={styles.titleContainer}>
//        <ThemedText type="title">Hello world</ThemedText>
//        <HelloWave />
//      </ThemedView>
//      <ThemedView style={styles.stepContainer}>
//        <ThemedText type="subtitle">Step 1: Try it</ThemedText>
//        <ThemedText>
//          Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
//          Press{' '}
//          <ThemedText type="defaultSemiBold">
//            {Platform.select({
//              ios: 'cmd + d',
//              android: 'cmd + m',
//              web: 'F12',
//            })}
//          </ThemedText>{' '}
//          to open developer tools.
//        </ThemedText>
//      </ThemedView>
//      <ThemedView style={styles.stepContainer}>
//        <Link href="/modal">
//          <Link.Trigger>
//            <ThemedText type="subtitle">Step 2: Explore</ThemedText>
//          </Link.Trigger>
//          <Link.Preview />
//          <Link.Menu>
//            <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
//            <Link.MenuAction
//              title="Share"
//              icon="square.and.arrow.up"
//              onPress={() => alert('Share pressed')}
//            />
//            <Link.Menu title="More" icon="ellipsis">
//              <Link.MenuAction
//                title="Delete"
//                icon="trash"
//                destructive
//                onPress={() => alert('Delete pressed')}
//              />
//            </Link.Menu>
//          </Link.Menu>
//        </Link>
//
//        <ThemedText>
//          {`Tap the Explore tab to learn more about what's included in this starter app.`}
//        </ThemedText>
//      </ThemedView>
//      <ThemedView style={styles.stepContainer}>
//        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
//        <ThemedText>
//          {`When you're ready, run `}
//          <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
//          <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
//          <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
//          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
//        </ThemedText>
//      </ThemedView>
//    </ParallaxScrollView>
//  );
//}
//
//const styles = StyleSheet.create({
//  titleContainer: {
//    flexDirection: 'row',
//    alignItems: 'center',
//    gap: 8,
//  },
//  stepContainer: {
//    gap: 8,
//    marginBottom: 8,
//  },
//  reactLogo: {
//    height: 178,
//    width: 290,
//    bottom: 0,
//    left: 0,
//    position: 'absolute',
//  },
//});
