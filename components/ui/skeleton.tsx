// app/components/ui/Skeleton.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';

interface SkeletonProps {
  style?: any;
  width?: number | string;
  height?: number | string;
}

export default function Skeleton({ 
  style, 
  width = '100%', 
  height = 16 
}: SkeletonProps) {
  return (
    <View 
      style={[
        styles.skeleton,
        { width, height },
        style
      ]} 
    />
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: '#F3F4F6', // bg-accent
    borderRadius: 6,
    // Animasi pulse tidak didukung di React Native tanpa library tambahan
    // Jadi kita gunakan warna solid saja
  },
});