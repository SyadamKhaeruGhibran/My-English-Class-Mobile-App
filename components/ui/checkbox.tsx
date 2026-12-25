// app/components/ui/Checkbox.tsx
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface CheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  style?: any;
}

export default function Checkbox({
  checked,
  onCheckedChange,
  disabled = false,
  style,
}: CheckboxProps) {
  const toggleCheckbox = () => {
    if (!disabled) {
      onCheckedChange(!checked);
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.checkbox,
        checked && styles.checkboxChecked,
        disabled && styles.checkboxDisabled,
        style,
      ]}
      onPress={toggleCheckbox}
      disabled={disabled}
      activeOpacity={0.8}
    >
      {checked && <Text style={styles.checkIcon}>✓</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  checkboxDisabled: {
    opacity: 0.5,
  },
  checkIcon: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});