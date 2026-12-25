// app/(tabs)/index.tsx
import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import Header from '../../components/Header';
import ProgressBadge from '../../components/ProgressBadge';
import BottomNav from '../../components/BottomNav';
import { MaterialIcons, Feather, FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';
// Di atas export default function LoginScreen() {
export const option = {
  headerShown: false,
};
export default function HomeScreen() {
  const router = useRouter();
  
  // Animasi fade-in untuk seluruh screen
  const fadeAnim = new Animated.Value(0);
  
  // Animasi stagger untuk grade levels
  const levelAnimations = [
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ];

  useEffect(() => {
    // Fade-in animation untuk screen
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();

    // Stagger animation untuk grade levels
    levelAnimations.forEach((anim, index) => {
      Animated.timing(anim, {
        toValue: 1,
        duration: 300,
        delay: index * 100, // Delay bertahap
        useNativeDriver: true,
      }).start();
    });
  }, []);

  const gradeLevels = [
    { id: 1, name: 'Elementary', subtitle: 'Grades 1-3', color: '#8B5CF6', icon: 'school' },
    { id: 2, name: 'Intermediate', subtitle: 'Grades 4-6', color: '#3B82F6', icon: 'book' },
    { id: 3, name: 'Middle School', subtitle: 'Grades 7-9', color: '#10B981', icon: 'local-library' },
    { id: 4, name: 'High School', subtitle: 'Grades 10-12', color: '#F97316', icon: 'school' },
  ];

  const quickStats = [
    { label: 'Lessons', value: '24', icon: 'book' },
    { label: 'Streak Days', value: '7', icon: 'whatshot' },
    { label: 'Achievements', value: '12', icon: 'emoji-events' },
  ];

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Header */}
      <Header title="Home" />

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.title}>Welcome back, Alex!</Text>
          <Text style={styles.subtitle}>Ready to learn today?</Text>
        </View>

        {/* Progress Badge */}
        <ProgressBadge level={5} xp={850} totalXp={1000} />

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          {quickStats.map((stat, index) => (
            <Animated.View 
              key={stat.label} 
              style={[
                styles.statCard,
                {
                  opacity: fadeAnim,
                  transform: [{
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0]
                    })
                  }]
                }
              ]}
            >
              <MaterialIcons 
                name={stat.icon as any} 
                size={24} 
                color="#3B82F6" 
                style={styles.statIcon}
              />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Animated.View>
          ))}
        </View>

        {/* Grade Levels */}
        <View style={styles.levelsSection}>
          <Text style={styles.sectionTitle}>Choose Your Level</Text>
          
          {gradeLevels.map((level, index) => (
            <Animated.View
              key={level.id}
              style={[
                {
                  opacity: levelAnimations[index],
                  transform: [{
                    translateX: levelAnimations[index].interpolate({
                      inputRange: [0, 1],
                      outputRange: [-50, 0]
                    })
                  }]
                }
              ]}
            >
              <TouchableOpacity
                style={[styles.levelCard, { backgroundColor: '#FFFFFF' }]}
                onPress={() => router.push(`/(tabs)/lessonlist?level=${encodeURIComponent(level.name)}`)}
                activeOpacity={0.9}
              >
                <View style={[styles.levelIcon, { backgroundColor: level.color }]}>
                  <MaterialIcons 
                    name={level.icon as any} 
                    size={24} 
                    color="#FFFFFF" 
                  />
                </View>
                <View style={styles.levelInfo}>
                  <Text style={styles.levelName}>{level.name}</Text>
                  <Text style={styles.levelSubtitle}>{level.subtitle}</Text>
                </View>
                <MaterialIcons 
                  name="arrow-forward" 
                  size={18} 
                  color="#9CA3AF" 
                />
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    padding: 16,
    paddingBottom: 80, // Ruang untuk bottom nav
  },
  welcomeSection: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    flex: 1,
    marginHorizontal: 4,
  },
  statIcon: {
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  levelsSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  levelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  levelIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  levelInfo: {
    flex: 1,
  },
  levelName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  levelSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
});