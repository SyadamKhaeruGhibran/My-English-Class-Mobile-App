// app/components/ui/Separator.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';

interface SeparatorProps {
  orientation?: 'horizontal' | 'vertical';
  style?: any;
}

export default function Separator({ 
  orientation = 'horizontal', 
  style 
}: SeparatorProps) {
  return (
    <View 
      style={[
        styles.separator,
        orientation === 'vertical' && styles.separatorVertical,
        style
      ]} 
    />
  );
}

const styles = StyleSheet.create({
  separator: {
    backgroundColor: '#E5E7EB', // bg-border
    height: 1,
    width: '100%',
  },
  separatorVertical: {
    height: '100%',
    width: 1,
  },
});