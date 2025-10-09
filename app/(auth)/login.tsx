import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { signIn, clearError } from '@/store/slices/auth-slice';
import constants from "@/constants/brand"

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();
    const dispatch = useAppDispatch();
    const { isLoading, error, user } = useAppSelector((state) => state.auth);

    useEffect(() => {
        if (user) {
            router.navigate('/(tabs)');
        }
    }, [user]);

    useEffect(() => {
        if (error) {
            Alert.alert('Login Error', error);
            dispatch(clearError());
        }
    }, [error]);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        dispatch(signIn({ email, password }));
    };

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Text style={styles.logoText}>{constants.serviceName}</Text>
            </View>

            <View style={styles.form}>
                <Text style={styles.title}>{constants.loginScreen.title}</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />

                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleLogin}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>{constants.loginScreen.action}</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.navigate("/(auth)/signup")}>
                    <Text style={styles.linkText}>
                        {constants.loginScreen.createAccountMessage} <Text style={styles.linkBold}>{constants.loginScreen.createAccountActionMessage}</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 20,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 80,
        marginBottom: 60,
    },
    logo: {
        width: 40,
        height: 40,
        backgroundColor: '#FF6B6B',
        borderRadius: 10,
        marginRight: 12,
    },
    logoText: {
        fontSize: 28,
        fontWeight: '700',
        color: '#FF6B6B',
    },
    form: {
        flex: 1,
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: '#1a1a1a',
        marginBottom: 32,
    },
    input: {
        height: 56,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        marginBottom: 16,
        backgroundColor: '#F9F9F9',
    },
    button: {
        height: 56,
        backgroundColor: '#FF5742',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 16,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    linkText: {
        textAlign: 'center',
        color: '#666',
        fontSize: 16,
    },
    linkBold: {
        color: '#FF5742',
        fontWeight: '600',
    },
});