// app/components/ui/Toggle.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface ToggleProps {
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
  children: React.ReactNode;
  variant?: 'default' | 'outline';
  size?: 'sm' | 'default' | 'lg';
  disabled?: boolean;
  style?: any;
}

export default function Toggle({
  pressed,
  onPressedChange,
  children,
  variant = 'default',
  size = 'default',
  disabled = false,
  style,
}: ToggleProps) {
  // Get size styles
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return styles.sizeSm;
      case 'lg':
        return styles.sizeLg;
      default:
        return styles.sizeDefault;
    }
  };

  // Get variant styles
  const getVariantStyles = () => {
    if (variant === 'outline') {
      return pressed 
        ? [styles.variantOutlinePressed, getSizeStyles()]
        : [styles.variantOutline, getSizeStyles()];
    }
    return pressed 
      ? [styles.variantDefaultPressed, getSizeStyles()]
      : [styles.variantDefault, getSizeStyles()];
  };

  return (
    <TouchableOpacity
      style={[styles.toggle, getVariantStyles(), disabled && styles.disabled, style]}
      onPress={() => !disabled && onPressedChange(!pressed)}
      activeOpacity={0.8}
      disabled={disabled}
    >
      {typeof children === 'string' ? (
        <Text style={styles.text}>{children}</Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
  },
  
  // Size variants
  sizeSm: {
    height: 32,
    paddingHorizontal: 6,
    minWidth: 32,
  },
  sizeDefault: {
    height: 36,
    paddingHorizontal: 8,
    minWidth: 36,
  },
  sizeLg: {
    height: 40,
    paddingHorizontal: 10,
    minWidth: 40,
  },
  
  // Variant styles - Default
  variantDefault: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },
  variantDefaultPressed: {
    backgroundColor: '#F3F4F6',
    borderColor: '#F3F4F6',
  },
  
  // Variant styles - Outline
  variantOutline: {
    backgroundColor: 'transparent',
    borderColor: '#D1D5DB',
  },
  variantOutlinePressed: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
  },
  
  // Disabled
  disabled: {
    opacity: 0.5,
  },
  
  text: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
});