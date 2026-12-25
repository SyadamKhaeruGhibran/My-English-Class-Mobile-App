// components/ui/FadeInContainer.tsx
import React, { useEffect } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface FadeInContainerProps {
  children: React.ReactNode;
}

export default function FadeInContainer({ children }: FadeInContainerProps) {
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});