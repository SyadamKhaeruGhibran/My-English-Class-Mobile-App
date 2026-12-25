// app/components/ui/Progress.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';

interface ProgressProps {
  value: number; // 0-100
  style?: any;
}

export default function Progress({ 
  value, 
  style 
}: ProgressProps) {
  // Pastikan nilai antara 0-100
  const clampedValue = Math.max(0, Math.min(100, value));

  return (
    <View style={[styles.container, style]}>
      <View 
        style={[
          styles.indicator, 
          { width: `${clampedValue}%` }
        ]} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#BFDBFE', // bg-primary/20
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  indicator: {
    backgroundColor: '#3B82F6', // bg-primary
    height: '100%',
  },
});