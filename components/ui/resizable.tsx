// app/components/ui/Resizable.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';

interface ResizablePanelGroupProps {
  children: React.ReactNode;
  direction?: 'horizontal' | 'vertical';
  style?: any;
}

export function ResizablePanelGroup({
  children,
  direction = 'horizontal',
  style,
}: ResizablePanelGroupProps) {
  return (
    <View 
      style={[
        styles.panelGroup,
        direction === 'vertical' && styles.panelGroupVertical,
        style
      ]}
    >
      {children}
    </View>
  );
}

interface ResizablePanelProps {
  children: React.ReactNode;
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
  style?: any;
}

export function ResizablePanel({
  children,
  defaultSize = 50,
  minSize = 10,
  maxSize = 90,
  style,
}: ResizablePanelProps) {
  // Untuk versi mobile, kita gunakan flex basis
  const flexValue = Math.max(minSize, Math.min(maxSize, defaultSize)) / 100;
  
  return (
    <View 
      style={[
        styles.panel,
        { flex: flexValue },
        style
      ]}
    >
      {children}
    </View>
  );
}

interface ResizableHandleProps {
  direction?: 'horizontal' | 'vertical';
  style?: any;
}

export function ResizableHandle({
  direction = 'horizontal',
  style,
}: ResizableHandleProps) {
  return (
    <View
      style={[
        styles.handle,
        direction === 'vertical' && styles.handleVertical,
        style
      ]}
    >
      {/* Grip indicator */}
      <View style={styles.gripContainer}>
        {[...Array(3)].map((_, i) => (
          <View 
            key={i} 
            style={[
              styles.gripDot,
              direction === 'vertical' && styles.gripDotVertical
            ]} 
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panelGroup: {
    flex: 1,
    flexDirection: 'row',
  },
  panelGroupVertical: {
    flexDirection: 'column',
  },
  panel: {
    flex: 1,
  },
  handle: {
    width: 8,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  handleVertical: {
    height: 8,
    width: '100%',
  },
  gripContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: 24,
  },
  gripDot: {
    width: 3,
    height: 3,
    backgroundColor: '#9CA3AF',
    borderRadius: 1.5,
    marginVertical: 1,
  },
  gripDotVertical: {
    width: 3,
    height: 3,
    marginVertical: 1,
  },
});