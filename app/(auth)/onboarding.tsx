// app/(auth)/onboarding.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Di atas export default function LoginScreen() {
export const option = {
  headerShown: false,
};
export default function OnboardingScreen() {
  const router = useRouter();

  const handleGetStarted = async () => {
    try {
      // Simpan status bahwa user sudah melewati onboarding
      await AsyncStorage.setItem('hasSeenOnboarding', 'true');
      // Arahkan ke signup
      router.push('/(auth)/signup');
    } catch (error) {
      console.error('Error saving onboarding status:', error);
      // Jika error, tetap arahkan ke signup
      router.push('/(auth)/signup');
    }
  };

  const handleHasAccount = async () => {
    try {
      // Simpan status onboarding juga untuk user yang sudah punya akun
      await AsyncStorage.setItem('hasSeenOnboarding', 'true');
      // Arahkan ke login
      router.push('/(auth)');
    } catch (error) {
      console.error('Error saving onboarding status:', error);
      // Jika error, tetap arahkan ke login
      router.push('/(auth)');
    }
  };

  return (
    <LinearGradient
      colors={['#3B82F6', '#2563EB']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Logo & Title */}
        <View style={styles.logoSection}>
          <View style={styles.logoCircle}>
            <MaterialIcons name="language" size={32} color="#FFFFFF" />
          </View>
          <Text style={styles.title}>My English Class</Text>
          <Text style={styles.subtitle}>Learn English the fun way!</Text>
        </View>

        {/* Features */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureCard}>
            <Feather name="book" size={24} color="#FFFFFF" style={styles.featureIcon} />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Interactive Lessons</Text>
              <Text style={styles.featureDesc}>Learn through engaging activities</Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <MaterialIcons name="emoji-events" size={24} color="#FFFFFF" style={styles.featureIcon} />
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Track Your Progress</Text>
              <Text style={styles.featureDesc}>Earn badges and level up</Text>
            </View>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleGetStarted}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleHasAccount}
          >
            <Text style={styles.secondaryButtonText}>I Have an Account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    padding: 24,
    paddingBottom: 40,
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 60,
  },
  logoCircle: {
    width: 96,
    height: 96,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#DBEAFE',
    textAlign: 'center',
  },
  featuresContainer: {
    gap: 16,
    marginTop: 40,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 16,
    borderRadius: 16,
  },
  featureIcon: {
    marginRight: 16,
    minWidth: 24,
    textAlign: 'center',
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 14,
    color: '#DBEAFE',
  },
  buttonContainer: {
    gap: 12,
    marginTop: 20,
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2563EB',
  },
  secondaryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});