// app/_layout.tsx
import { Stack } from 'expo-router';
import { useAuth } from '../hooks/useAuth';
import React, { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RootLayout() {
  const { isAuthenticated, loading } = useAuth();

  const [hasSeenOnboarding, setHasSeenOnboarding] = React.useState<boolean | null>(null);

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const seen = await AsyncStorage.getItem('hasSeenOnboarding');
        setHasSeenOnboarding(seen === 'true');
      } catch (error) {
        console.error('Error checking onboarding status:', error);
        setHasSeenOnboarding(false);
      }
    };
    checkOnboarding();
  }, []);

  if (loading || hasSeenOnboarding === null) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false, // ✅ Sembunyikan header di semua screen
      }}
    >
      {!hasSeenOnboarding ? (
        <Stack.Screen 
          name="(auth)/onboarding" 
          options={{ headerShown: false }} 
        />
      ) : isAuthenticated ? (
        <Stack.Screen 
          name="(tabs)" 
          options={{ headerShown: false }} 
        />
      ) : (
        <Stack.Screen 
          name="(auth)" 
          options={{ headerShown: false }} 
        />
      )}
    </Stack>
  );
}