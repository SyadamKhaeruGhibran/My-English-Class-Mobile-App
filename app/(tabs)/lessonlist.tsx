// app/(tabs)/lessonlist.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Header from '../../components/Header';
import LessonCard from '../../components/LessonCard';
import BottomNav from '../../components/BottomNav';
import { MaterialIcons, Feather } from '@expo/vector-icons';
// Di atas export default function LoginScreen() {
export const option = {
  headerShown: false,
};
export default function LessonListScreen() {
  const router = useRouter();
  const { level } = useLocalSearchParams();
  const displayLevel = Array.isArray(level) ? level[0] : level || 'All Levels';
  
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Animasi fade-in untuk konten
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  const categories = [
    { id: 'all', name: 'All', icon: 'book' },
    { id: 'vocabulary', name: 'Vocabulary', icon: 'text-snippet' },
    { id: 'grammar', name: 'Grammar', icon: 'rule' },
    { id: 'listening', name: 'Listening', icon: 'headphones' },
    { id: 'speaking', name: 'Speaking', icon: 'mic' },
  ];

  const lessons = [
    {
      id: 1,
      title: 'Basic Greetings',
      category: 'Vocabulary',
      categoryId: 'vocabulary',
      duration: '15 min',
      progress: 75,
      level: 'Beginner',
    },
    {
      id: 2,
      title: 'Present Tense',
      category: 'Grammar',
      categoryId: 'grammar',
      duration: '20 min',
      progress: 30,
      level: 'Beginner',
    },
    {
      id: 3,
      title: 'Daily Conversations',
      category: 'Listening',
      categoryId: 'listening',
      duration: '12 min',
      progress: 0,
      level: 'Beginner',
    },
    {
      id: 4,
      title: 'Pronunciation Practice',
      category: 'Speaking',
      categoryId: 'speaking',
      duration: '18 min',
      progress: 50,
      level: 'Beginner',
    },
    {
      id: 5,
      title: 'Common Phrases',
      category: 'Vocabulary',
      categoryId: 'vocabulary',
      duration: '10 min',
      progress: 100,
      level: 'Beginner',
    },
    {
      id: 6,
      title: 'Past Tense Basics',
      category: 'Grammar',
      categoryId: 'grammar',
      duration: '25 min',
      progress: 0,
      level: 'Intermediate',
    },
  ];

  const filteredLessons = activeCategory === 'all'
    ? lessons
    : lessons.filter(lesson => lesson.categoryId === activeCategory);

  return (
    <View style={styles.container}>
      {/* Header */}
      <Header title={displayLevel} showBack={true} />

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Category Filter */}
          <View style={styles.categoryContainer}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryButton,
                  activeCategory === category.id
                    ? styles.categoryButtonActive
                    : styles.categoryButtonInactive,
                ]}
                onPress={() => setActiveCategory(category.id)}
              >
                <MaterialIcons 
                  name={category.icon as any} 
                  size={16} 
                  color={activeCategory === category.id ? '#FFFFFF' : '#3B82F6'} 
                />
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === category.id && styles.categoryTextActive,
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Lessons List */}
          <View style={styles.lessonsSection}>
            <View style={styles.lessonsHeader}>
              <Text style={styles.lessonsTitle}>
                {activeCategory === 'all'
                  ? 'All Lessons'
                  : `${categories.find(c => c.id === activeCategory)?.name} Lessons`}
              </Text>
              <Text style={styles.lessonsCount}>{filteredLessons.length} lessons</Text>
            </View>

            {filteredLessons.map((lesson, index) => (
              <Animated.View
                key={lesson.id}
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
                <LessonCard
                  title={lesson.title}
                  category={lesson.category}
                  duration={lesson.duration}
                  progress={lesson.progress}
                  level={lesson.level}
                  onPress={() => router.push(`/lessonview?lessonId=${lesson.id}`)}
                />
              </Animated.View>
            ))}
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
  categoryContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
    overflow: 'scroll',
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 80,
  },
  categoryButtonActive: {
    backgroundColor: '#3B82F6',
  },
  categoryButtonInactive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  lessonsSection: {
    marginTop: 16,
  },
  lessonsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  lessonsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  lessonsCount: {
    fontSize: 14,
    color: '#6B7280',
  },
});