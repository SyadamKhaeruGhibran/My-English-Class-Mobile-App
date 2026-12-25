// app/components/ui/ProgressBadge.tsx
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

interface ProgressBadgeProps {
  level: number;
  xp: number;
  totalXp: number;
}

export default function ProgressBadge({ level, xp, totalXp }: ProgressBadgeProps) {
  // Animasi fade-in untuk seluruh badge
  const fadeAnim = new Animated.Value(0);
  
  // Animasi progress bar
  const progressAnim = new Animated.Value(0);

  // ✅ Hindari pembagian dengan nol
  const progress = totalXp > 0 ? (xp / totalXp) * 100 : 0;

  useEffect(() => {
    // Fade-in animation untuk seluruh badge
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    // Progress bar animation
    Animated.timing(progressAnim, {
      toValue: Math.min(progress, 100),
      duration: 1000,
      useNativeDriver: false, // Harus false untuk width animasi
    }).start();
  }, [progress]);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={['#3B82F6', '#2563EB']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          {/* Level Info */}
          <View style={styles.levelInfo}>
            <View style={styles.trophyContainer}>
              <MaterialIcons 
                name="emoji-events" 
                size={20} 
                color="#FFFFFF" 
              />
            </View>
            <View>
              <Text style={styles.label}>Current Level</Text>
              <Text style={styles.level}>Level {level}</Text>
            </View>
          </View>

          {/* XP Info */}
          <View style={styles.xpInfo}>
            <Text style={styles.label}>XP Progress</Text>
            <Text style={styles.xpValue}>{xp}/{totalXp}</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBarContainer}>
          <Animated.View 
            style={[
              styles.progressBarFill, 
              { 
                width: progressAnim.interpolate({
                  inputRange: [0, 100],
                  outputRange: ['0%', '100%']
                })
              }
            ]} 
          />
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    marginBottom: 24,
    overflow: 'hidden',
  },
  gradient: {
    padding: 16,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  levelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  trophyContainer: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  level: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  xpInfo: {
    alignItems: 'flex-end',
  },
  xpValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
});