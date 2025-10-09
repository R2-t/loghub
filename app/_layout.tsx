import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import {Appearance} from "react-native";
import { Colors } from "@/constants/theme";
import {Provider} from "react-redux";
import {store} from "@/store";
import AuthListener from "@/components/auth-listener";
import {useEffect} from "react";
import {useAppDispatch, useAppSelector} from "@/store/hooks";
import {checkSession} from "@/store/slices/auth-slice";

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function Root() {
  const colorScheme = Appearance.getColorScheme();

  const theme = colorScheme === "dark" ? Colors.dark : Colors.light

  return (
    <Provider store={store}>
        <AuthListener>
            <RootNavigator />
        </AuthListener>
    </Provider>
  );
}

function RootNavigator() {
    const { session } = useAppSelector((state) => state.auth)
    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(checkSession())
    }, [dispatch])

    return (
        <Stack>
            <Stack.Protected guard={!!session}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false}}/>
            </Stack.Protected>
            <Stack.Protected guard={!session}>
                <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            </Stack.Protected>
        </Stack>
    )
}