// components/ui/SlideTransition.tsx
import React, { useEffect } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface SlideTransitionProps {
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
}

export default function SlideTransition({ 
  children, 
  direction = 'left' 
}: SlideTransitionProps) {
  const slideAnim = new Animated.Value(
    direction === 'left' ? 300 : 
    direction === 'right' ? -300 : 
    direction === 'up' ? 300 : -300
  );

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  // ✅ Gunakan kondisi eksplisit
  const transformStyle = 
    direction === 'left' || direction === 'right'
      ? { transform: [{ translateX: slideAnim }] }
      : { transform: [{ translateY: slideAnim }] };

  return (
    <Animated.View 
      style={[styles.container, transformStyle]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});