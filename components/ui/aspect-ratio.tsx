// app/components/ui/AspectRatio.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';

interface AspectRatioProps {
  children: React.ReactNode;
  ratio?: number; // width / height (misal: 16/9 = 1.78)
  style?: any;
}

export default function AspectRatio({ 
  children, 
  ratio = 1, // default square (1:1)
  style 
}: AspectRatioProps) {
  return (
    <View style={[styles.container, { aspectRatio: ratio }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});