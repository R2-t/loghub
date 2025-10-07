import { Tabs } from 'expo-router';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import {Home, Plus, User} from "lucide-react-native";
import {View, StyleSheet} from "react-native";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        tabBarInactiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
        <Tabs.Screen
            name="index"
            options={{
                tabBarIcon: ({ focused }) => (
                    <Home size={28} color={focused ? '#FF5742' : '#333'} strokeWidth={2} />
                ),
            }}
        />

        <Tabs.Screen
            name="create"
            options={{
                tabBarIcon: ({ focused }) => (
                    <View style={styles.createButton}>
                        <Plus size={32} color="#fff" strokeWidth={2.5} />
                    </View>
                ),
            }}
        />

        <Tabs.Screen
            name="profile"
            options={{
                tabBarIcon: ({ focused }) => (
                    <User size={28} color={focused ? '#FF5742' : '#333'} strokeWidth={2} />
                ),
            }}
        />
    </Tabs>
  );
}

const styles = StyleSheet.create({
    createButton: {}
})
