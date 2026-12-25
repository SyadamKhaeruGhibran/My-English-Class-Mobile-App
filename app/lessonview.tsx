// app/lessonview.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Stack } from 'expo-router';
// Di atas export default function LoginScreen() {
export const option = {
  headerShown: false,
};

// Define types
interface LessonStep {
  type: string;
}

interface IntroStep extends LessonStep {
  type: 'intro';
  title: string;
  description: string;
}

interface LessonStepData extends LessonStep {
  type: 'lesson';
  title: string;
  content: Array<{ text: string; translation: string }>;
}

interface QuizStep extends LessonStep {
  type: 'quiz';
  question: string;
  options: string[];
  correctAnswer: number;
}

interface CompletionStep extends LessonStep {
  type: 'completion';
  title: string;
  xpEarned: number;
}

type LessonStepType = IntroStep | LessonStepData | QuizStep | CompletionStep;

export default function LessonView() {
  const router = useRouter();
  const { lessonId } = useLocalSearchParams();
  const displayLessonId = Array.isArray(lessonId) ? lessonId[0] : lessonId || '1';
  
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Data pelajaran
  const lessonSteps: LessonStepType[] = [
    {
      type: 'intro',
      title: 'Basic Greetings',
      description: 'Learn how to greet people in English',
    },
    {
      type: 'lesson',
      title: 'Common Greetings',
      content: [
        { text: 'Hello', translation: 'A general greeting' },
        { text: 'Hi', translation: 'Informal greeting' },
        { text: 'Good morning', translation: 'Morning greeting' },
        { text: 'Good afternoon', translation: 'Afternoon greeting' },
      ],
    },
    {
      type: 'quiz',
      question: 'How do you greet someone in the morning?',
      options: [
        'Good evening',
        'Good morning',
        'Good night',
        'Goodbye',
      ],
      correctAnswer: 1,
    },
    {
      type: 'completion',
      title: 'Lesson Complete!',
      xpEarned: 50,
    },
  ];

  const currentStepData = lessonSteps[currentStep];
  const progress = ((currentStep + 1) / lessonSteps.length) * 100;

  const handleNext = () => {
    if (currentStep < lessonSteps.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    } else {
      router.back();
    }
  };

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    if (currentStepData.type === 'quiz') {
      const correct = index === (currentStepData as QuizStep).correctAnswer;
      setIsCorrect(correct);
    }
  };

  const renderContent = () => {
    if (currentStepData.type === 'intro') {
      const step = currentStepData as IntroStep;
      return (
        <View style={styles.centerContent}>
          <View style={styles.emojiBox}>
            <Text style={styles.emoji}>👋</Text>
          </View>
          <Text style={styles.title}>{step.title}</Text>
          <Text style={styles.description}>{step.description}</Text>
        </View>
      );
    }

    if (currentStepData.type === 'lesson') {
      const step = currentStepData as LessonStepData;
      return (
        <View>
          <Text style={styles.sectionTitle}>{step.title}</Text>
          {step.content.map((item, idx) => (
            <View key={idx} style={styles.lessonItem}>
              <View style={styles.lessonRow}>
                <Text style={styles.lessonText}>{item.text}</Text>
                <TouchableOpacity style={styles.audioButton}>
                  <Text>🔊</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.translation}>{item.translation}</Text>
            </View>
          ))}
        </View>
      );
    }

    if (currentStepData.type === 'quiz') {
      const step = currentStepData as QuizStep;
      return (
        <View>
          <Text style={styles.question}>{step.question}</Text>
          {step.options.map((option, idx) => {
            const isSelected = selectedAnswer === idx;
            const showCorrect = isSelected && isCorrect === true;
            const showIncorrect = isSelected && isCorrect === false;

            return (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.quizOption,
                  showCorrect && styles.correctOption,
                  showIncorrect && styles.incorrectOption,
                  isSelected && !showCorrect && !showIncorrect && styles.selectedOption
                ]}
                onPress={() => handleAnswerSelect(idx)}
                disabled={selectedAnswer !== null}
              >
                <Text style={styles.optionText}>{option}</Text>
                {showCorrect && <Text style={styles.checkIcon}>✓</Text>}
              </TouchableOpacity>
            );
          })}

          {isCorrect !== null && (
            <View style={isCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect}>
              <Text style={styles.feedbackTitle}>
                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </Text>
              <Text style={styles.feedbackMessage}>
                {isCorrect
                  ? 'Great job! Keep it up.'
                  : 'The correct answer is "Good morning".'}
              </Text>
            </View>
          )}
        </View>
      );
    }

    if (currentStepData.type === 'completion') {
      const step = currentStepData as CompletionStep;
      return (
        <View style={styles.centerContent}>
          <View style={styles.trophyBox}>
            <Text style={styles.trophy}>🏆</Text>
          </View>
          <Text style={styles.title}>{step.title}</Text>
          <View style={styles.xpBox}>
            <Text style={styles.xpLabel}>XP Earned</Text>
            <Text style={styles.xpValue}>+{step.xpEarned}</Text>
          </View>
          <Text style={styles.description}>You're making great progress!</Text>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Lesson</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <Animated.View
          style={[
            styles.progressBarFill,
            { width: `${progress}%` },
          ]}
        />
      </View>

      {/* Content */}
      <ScrollView style={styles.content}>
        {renderContent()}
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.nextButton,
            (currentStepData.type === 'quiz' && isCorrect === null) && styles.nextButtonDisabled,
          ]}
          onPress={handleNext}
          disabled={currentStepData.type === 'quiz' && isCorrect === null}
        >
          <Text style={styles.nextButtonText}>
            {currentStep === lessonSteps.length - 1 ? 'Complete' : 'Continue'}
          </Text>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    fontSize: 20,
    color: '#1E40AF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  centerContent: {
    alignItems: 'center',
    marginTop: 40,
  },
  emojiBox: {
    width: 80,
    height: 80,
    backgroundColor: '#DBEAFE',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  trophyBox: {
    width: 96,
    height: 96,
    backgroundColor: '#FEF3C7',
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emoji: {
    fontSize: 32,
  },
  trophy: {
    fontSize: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 20,
  },
  lessonItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  lessonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  lessonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  audioButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  translation: {
    fontSize: 14,
    color: '#6B7280',
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 20,
  },
  quizOption: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedOption: {
    borderColor: '#3B82F6',
    backgroundColor: '#EFF6FF',
  },
  correctOption: {
    borderColor: '#10B981',
    backgroundColor: '#ECFDF5',
  },
  incorrectOption: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  optionText: {
    fontSize: 16,
    color: '#111827',
    flex: 1,
  },
  checkIcon: {
    fontSize: 20,
    color: '#10B981',
  },
  feedbackCorrect: {
    backgroundColor: '#ECFDF5',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  feedbackIncorrect: {
    backgroundColor: '#FEF2F2',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  feedbackTitle: {
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  feedbackMessage: {
    fontSize: 14,
    color: '#6B7280',
  },
  xpBox: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    alignItems: 'center',
    width: '100%',
  },
  xpLabel: {
    fontSize: 14,
    color: '#3B82F6',
    marginBottom: 8,
  },
  xpValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  buttonContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  nextButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  nextButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  arrow: {
    fontSize: 18,
    color: '#FFFFFF',
  },
});