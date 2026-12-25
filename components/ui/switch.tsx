// app/components/ui/Switch.tsx
import React from 'react';
import { Switch as RNSwitch, StyleSheet } from 'react-native';

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  style?: any;
}

export default function Switch({
  value,
  onValueChange,
  disabled = false,
  style,
}: SwitchProps) {
  return (
    <RNSwitch
      style={[styles.switch, style]}
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{ false: '#E5E7EB', true: '#3B82F6' }} // bg-switch-background / bg-primary
      thumbColor={value ? '#FFFFFF' : '#F9FAFB'} // bg-card / bg-card-foreground
    />
  );
}

const styles = StyleSheet.create({
  switch: {
    transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }], // Sesuaikan ukuran jika perlu
  },
});