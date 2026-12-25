// app/components/ui/BottomNav.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { MaterialIcons, Feather, FontAwesome } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BottomNav() {
  const router = useRouter();
  const segments = useSegments();
  
  const currentRoute = typeof segments[segments.length - 1] === 'string' 
    ? segments[segments.length - 1] 
    : 'index';

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <View style={styles.container}>
        {/* Home */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/(tabs)')}
        >
          <MaterialIcons 
            name="home" 
            size={24} 
            color={currentRoute === 'index' ? '#3B82F6' : '#9CA3AF'} 
          />
          <Text style={[styles.label, currentRoute === 'index' ? styles.labelActive : styles.labelInactive]}>
            Home
          </Text>
        </TouchableOpacity>

        {/* Lessons */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/(tabs)/lessonlist')}
        >
          <Feather 
            name="book" 
            size={24} 
            color={currentRoute === 'lessonlist' ? '#3B82F6' : '#9CA3AF'} 
          />
          <Text style={[styles.label, currentRoute === 'lessonlist' ? styles.labelActive : styles.labelInactive]}>
            Lessons
          </Text>
        </TouchableOpacity>

        {/* Profile */}
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/(tabs)/profile')}
        >
          <FontAwesome 
            name="user" 
            size={24} 
            color={currentRoute === 'profile' ? '#3B82F6' : '#9CA3AF'} 
          />
          <Text style={[styles.label, currentRoute === 'profile' ? styles.labelActive : styles.labelInactive]}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: 'transparent',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 64,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingHorizontal: 16,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
  labelActive: {
    color: '#3B82F6',
  },
  labelInactive: {
    color: '#9CA3AF',
  },
});