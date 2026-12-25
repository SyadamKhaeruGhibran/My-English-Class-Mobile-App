// app/components/ui/ScrollArea.tsx
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

interface ScrollAreaProps {
  children: React.ReactNode;
  style?: any;
  horizontal?: boolean;
}

export default function ScrollArea({ 
  children, 
  style,
  horizontal = false,
}: ScrollAreaProps) {
  return (
    <ScrollView
      style={[styles.container, style]}
      horizontal={horizontal}
      showsVerticalScrollIndicator={true}
      showsHorizontalScrollIndicator={horizontal}
      contentContainerStyle={horizontal ? styles.contentHorizontal : styles.contentVertical}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentVertical: {
    padding: 0,
  },
  contentHorizontal: {
    flexDirection: 'row',
    padding: 0,
  },
});