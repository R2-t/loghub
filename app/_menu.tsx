import {StyleSheet, Appearance, Platform, FlatList, View, Text, Image} from "react-native";
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context";
import {type ColorSchemeName} from "react-native";

import { Colors } from "@/constants/theme";
import {MENU_ITEMS} from "@/constants/MenuItems";
import MENU_IMAGES from "@/constants/MenuImages"

export default function Menu() {
    const colorScheme = Appearance.getColorScheme()

    const theme = colorScheme === "dark" ? Colors.dark : Colors.light

    const styles = CreateStyle(theme, colorScheme)

    const separatorComponent = () => <View style={styles.separator} />

    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <FlatList
                    data={MENU_ITEMS}
                    keyExtractor={(item) => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.contentContainer}
                    ItemSeparatorComponent={separatorComponent}
                    renderItem={({ item }) => (
                    <View style={styles.row}>
                        <View style={styles.menuTextRow}>
                            <Text style={[styles.menuItemText, styles.menuItemTitle]}>{item.title}</Text>
                            <Text style={styles.menuItemText}>{item.description}</Text>
                        </View>
                        <Image
                            source={MENU_IMAGES[item.id -1]}
                            style={styles.menuImage}
                            />
                    </View>
                )} />
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

function CreateStyle(theme: typeof Colors[keyof typeof Colors], colorScheme: ColorSchemeName) {
    return StyleSheet.create({
        contentContainer: {
            paddingTop: 5,
            paddingBottom: 20,
            paddingHorizontal: 12,
            backgroundColor: theme.background
        },
        separator: {
            height: 1,
            backgroundColor: colorScheme === "dark" ? "papayawhip" : "#000",
            width: "50%",
            maxWidth: "auto",
            marginHorizontal: "auto",
            marginBottom: 10
        },
        row: {
            flexDirection: "row",
            width: "100%",
            height: 100,
            marginBottom: 10,
            borderStyle: "solid",
            borderColor: colorScheme === "dark" ? "papayawhip" : "#000",
            borderWidth: 1,
            borderRadius: 20,
            overflow: "hidden",
            marginHorizontal: "auto"
        },
        menuTextRow: {
            flexDirection: "column",
            gap: 10,
            width: "65%",
            paddingTop: 10,
            paddingLeft: 10,
            paddingRight: 5,
            flexGrow: 1
        },
        menuItemText: {
            color: theme.text
        },
        menuItemTitle: {
            fontSize: 18,
            textDecorationLine: "underline"
        },
        menuImage: {
            width: 100,
            height: 100
        }
    })
}