// components/ui/LessonCard.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { MaterialIcons, Feather } from '@expo/vector-icons';

interface LessonCardProps {
  title: string;
  category: string;
  duration: string;
  progress?: number;
  level: string;
  iconName?: string; // ✅ Ganti dari icon?: string
  onPress?: () => void;
  lessonId?: number;
}

export default function LessonCard({
  title,
  category,
  duration,
  progress = 0,
  level,
  iconName = 'book', // ✅ Default ikon profesional
  onPress,
}: LessonCardProps) {
  const [isPressed, setIsPressed] = useState(false);
  
  // Animasi scale untuk touch feedback
  const scaleValue = new Animated.Value(1);
  
  // Animasi fade-in saat komponen mount
  const fadeAnim = new Animated.Value(0);

  // Animasi progress bar
  const progressAnim = new Animated.Value(0);

  useEffect(() => {
    // Fade-in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Progress bar animation (hanya jika ada progress)
    if (progress > 0) {
      Animated.timing(progressAnim, {
        toValue: progress,
        duration: 600,
        useNativeDriver: false,
      }).start();
    }
  }, []);

  useEffect(() => {
    // Scale animation saat pressed state berubah
    if (isPressed) {
      Animated.spring(scaleValue, {
        toValue: 0.97,
        useNativeDriver: true,
        friction: 12,
        tension: 40,
      }).start();
    } else {
      Animated.spring(scaleValue, {
        toValue: 1,
        useNativeDriver: true,
        friction: 12,
        tension: 40,
      }).start();
    }
  }, [isPressed]);

  const handlePressIn = () => {
    setIsPressed(true);
  };

  const handlePressOut = () => {
    setIsPressed(false);
  };

  const handlePress = () => {
    if (onPress) {
      onPress();
    }
  };

  // Helper function untuk mapping kategori ke ikon
  const getCategoryIcon = (category: string): string => {
    switch (category.toLowerCase()) {
      case 'vocabulary':
        return 'text-snippet';
      case 'grammar':
        return 'rule';
      case 'listening':
        return 'headphones';
      case 'speaking':
        return 'mic';
      case 'reading':
        return 'menu-book';
      case 'writing':
        return 'edit';
      default:
        return 'book';
    }
  };

  const iconToUse = iconName || getCategoryIcon(category);

  return (
    <Animated.View 
      style={[
        styles.cardContainer,
        { 
          opacity: fadeAnim,
          transform: [{ scale: scaleValue }]
        }
      ]}
    >
      <Pressable
        style={styles.card}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <MaterialIcons 
              name={iconToUse as any} 
              size={24} 
              color="#3B82F6" 
            />
          </View>

          <View style={styles.textContainer}>
            <View style={styles.titleRow}>
              <Text style={styles.title} numberOfLines={1}>
                {title}
              </Text>
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>{level}</Text>
              </View>
            </View>

            <Text style={styles.category}>{category}</Text>

            <View style={styles.footer}>
              <View style={styles.duration}>
                <Feather name="clock" size={14} color="#9CA3AF" />
                <Text style={styles.durationText}>{duration}</Text>
              </View>

              {progress > 0 && (
                <View style={styles.progressInfo}>
                  <Feather name="star" size={14} color="#D97706" />
                  <Text style={styles.progressText}>{progress}%</Text>
                </View>
              )}
            </View>

            {progress > 0 && (
              <View style={styles.progressBarContainer}>
                <Animated.View 
                  style={[
                    styles.progressBarFill, 
                    { width: progressAnim.interpolate({
                      inputRange: [0, 100],
                      outputRange: ['0%', '100%']
                    }) }
                  ]} 
                />
              </View>
            )}
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 48,
  },
  content: {
    flexDirection: 'row',
    gap: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 48,
  },
  textContainer: {
    flex: 1,
    minWidth: 0,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  levelBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  levelText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#16A34A',
  },
  category: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  duration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  progressInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#D97706',
    fontWeight: '500',
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 3,
  },
});