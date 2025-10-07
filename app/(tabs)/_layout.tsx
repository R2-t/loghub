import { Tabs } from 'expo-router';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import {Compass, Home, Plus, User, Map, X} from "lucide-react-native";
import {View, StyleSheet, Modal, Pressable, TouchableOpacity, Text} from "react-native";
import {useState} from "react";
import {useRouter} from "expo-router";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter()
  const [createModalVisible, setCreateModalVisible] = useState(false);

  const handleCreatePress = () => {
      setCreateModalVisible(true);
  };

  const handleTripPlan = () => {
      console.log('Create Trip Plan');
      setCreateModalVisible(false);
      router.navigate("/(tabs)/create")
  };

  const handleGuide = () => {
      console.log('Create Guide');
      setCreateModalVisible(false);
  };


  return (
  <>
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
                  title: "home"
              }}
          />

          <Tabs.Screen
              name="create"
              options={{
                  tabBarIcon: ({ focused }) => (
                      <Plus size={32} color="#FF5742" strokeWidth={2.5} />
                  ),
              }}
              listeners={{
                  tabPress: (e) => {
                      e.preventDefault()
                      handleCreatePress()
                  }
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

      <Modal
          animationType="fade"
          transparent={true}
          visible={createModalVisible}
          onRequestClose={() => setCreateModalVisible(false)}
      >
          <View style={styles.createModalOverlay}>
              <Pressable
                  style={styles.createModalBackdrop}
                  onPress={() => setCreateModalVisible(false)}
              />

              <View style={styles.createModalContent}>

                  <View style={styles.createOptions}>
                      <TouchableOpacity
                          style={styles.createOption}
                          onPress={handleTripPlan}
                      >
                          <View style={styles.createOptionIcon}>
                              <Map size={20} color="#333" strokeWidth={2} />
                          </View>
                          <Text style={styles.createOptionText}>Trip plan</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                          style={styles.createOption}
                          onPress={handleGuide}
                      >
                          <View style={styles.createOptionIcon}>
                              <Compass size={20} color="#333" strokeWidth={2} />
                          </View>
                          <Text style={styles.createOptionText}>Guide</Text>
                      </TouchableOpacity>
                  </View>
              </View>
          </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
    createModalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    createModalBackdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    createModalContent: {
        paddingBottom: 120,
        alignItems: 'center',
    },
    createOptions: {
        flexDirection: 'row',
        gap: 16,
    },
    createOption: {
        backgroundColor: '#fff',
        borderRadius: 20,
        paddingVertical: 12,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        width: 80,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    createOptionIcon: {
        width: 20,
        height: 20,
        borderRadius: 24,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    createOptionText: {
        fontWeight: '500',
        fontSize: 12,
        color: '#333',
    }
})
