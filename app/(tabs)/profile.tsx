// app/(tabs)/profile.tsx
import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Header from '../../components/Header';
import BottomNav from '../../components/BottomNav';
import { useAuth } from '../../hooks/useAuth';
import { MaterialIcons, Feather, FontAwesome, AntDesign } from '@expo/vector-icons';
// Di atas export default function LoginScreen() {
export const option = {
  headerShown: false,
};
export default function ProfileScreen() {
  const router = useRouter();
  const { logout } = useAuth();
  
  // Animasi fade-in untuk konten
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const achievements = [
    { id: 1, name: 'First Lesson', icon: 'school', earned: true },
    { id: 2, name: '7 Day Streak', icon: 'whatshot', earned: true },
    { id: 3, name: 'Grammar Master', icon: 'rule', earned: true },
    { id: 4, name: 'Vocabulary Pro', icon: 'text-snippet', earned: false },
    { id: 5, name: 'Perfect Score', icon: 'star', earned: false },
    { id: 6, name: 'Practice Makes Perfect', icon: 'emoji-events', earned: true },
  ];

  const stats = [
    { label: 'Lessons Completed', value: '24', icon: 'book' },
    { label: 'Current Streak', value: '7 days', icon: 'whatshot' },
    { label: 'Total XP', value: '1,250', icon: 'star' },
    { label: 'Learning Since', value: 'Jan 2026', icon: 'calendar-today' },
  ];

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Header title="Profile" />

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Profile Header */}
          <LinearGradient
            colors={['#3B82F6', '#2563EB']}
            style={styles.profileHeader}
          >
            <View style={styles.headerTop}>
              <View style={styles.avatar}>
                <FontAwesome name="user" size={28} color="#FFFFFF" />
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>Alex Johnson</Text>
                <Text style={styles.userLevel}>Level 5 Learner</Text>
              </View>
              <View style={styles.settingsButton}>
                <MaterialIcons name="settings" size={20} color="#FFFFFF" />
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>5</Text>
                <Text style={styles.statLabel}>Level</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>1,250</Text>
                <Text style={styles.statLabel}>Total XP</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>24</Text>
                <Text style={styles.statLabel}>Lessons</Text>
              </View>
            </View>
          </LinearGradient>

          {/* Progress Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Progress</Text>
            <View style={styles.statsGrid}>
              {stats.map((stat, index) => (
                <Animated.View
                  key={index}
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
                    size={20} 
                    color="#3B82F6" 
                    style={styles.statIcon}
                  />
                  <Text style={styles.statNumber}>{stat.value}</Text>
                  <Text style={styles.statLabelSmall}>{stat.label}</Text>
                </Animated.View>
              ))}
            </View>
          </View>

          {/* Achievements */}
          <View style={styles.section}>
            <View style={styles.achievementsHeader}>
              <Text style={styles.sectionTitle}>Achievements</Text>
              <MaterialIcons name="emoji-events" size={20} color="#3B82F6" />
            </View>
            <View style={styles.achievementsGrid}>
              {achievements.map((ach, index) => (
                <Animated.View
                  key={ach.id}
                  style={[
                    styles.achievementCard,
                    !ach.earned && styles.achievementLocked,
                    {
                      opacity: fadeAnim,
                      transform: [{
                        translateX: fadeAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [-30, 0]
                        })
                      }]
                    }
                  ]}
                >
                  <MaterialIcons 
                    name={ach.icon as any} 
                    size={24} 
                    color={ach.earned ? "#3B82F6" : "#9CA3AF"} 
                    style={styles.achievementIcon}
                  />
                  <Text style={styles.achievementName} numberOfLines={2}>
                    {ach.name}
                  </Text>
                </Animated.View>
              ))}
            </View>
          </View>

          {/* Settings & Logout */}
          <View style={styles.optionsSection}>
            <Animated.View
              style={{
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0]
                  })
                }]
              }}
            >
              <TouchableOpacity style={styles.optionItem}>
                <Text style={styles.optionText}>Account Settings</Text>
                <MaterialIcons name="settings" size={20} color="#3B82F6" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.optionItem}>
                <Text style={styles.optionText}>Learning Goals</Text>
                <Feather name="target" size={20} color="#3B82F6" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutText}>Logout</Text>
                <AntDesign name="logout" size={20} color="#DC2626" />
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Bottom Navigation */}
      <BottomNav />
    </View>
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
  profileHeader: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 64,
    height: 64,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  userLevel: {
    fontSize: 14,
    color: '#DBEAFE',
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#DBEAFE',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    alignItems: 'center',
  },
  statIcon: {
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statLabelSmall: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  achievementsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    width: '30%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    marginBottom: 12,
  },
  achievementLocked: {
    opacity: 0.5,
  },
  achievementIcon: {
    marginBottom: 8,
  },
  achievementName: {
    fontSize: 11,
    fontWeight: '500',
    color: '#111827',
    textAlign: 'center',
  },
  optionsSection: {
    marginTop: 16,
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  logoutButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#DC2626',
  },
});