// app/components/ui/Label.tsx
import React from 'react';
import { Text, StyleSheet } from 'react-native';

interface LabelProps {
  children: string;
  disabled?: boolean;
  style?: any;
}

export default function Label({
  children,
  disabled = false,
  style,
}: LabelProps) {
  return (
    <Text style={[styles.label, disabled && styles.labelDisabled, style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  labelDisabled: {
    opacity: 0.5,
  },
});