// app/components/ui/Badge.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface BadgeProps {
  children: string;
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  style?: any;
}

export default function Badge({ 
  children, 
  variant = 'default',
  style 
}: BadgeProps) {
  return (
    <View style={[
      styles.badge,
      variant === 'default' && styles.default,
      variant === 'secondary' && styles.secondary,
      variant === 'destructive' && styles.destructive,
      variant === 'outline' && styles.outline,
      style,
    ].filter(Boolean)}>
      <Text style={[
        styles.text,
        variant === 'default' && styles.defaultText,
        variant === 'secondary' && styles.secondaryText,
        variant === 'destructive' && styles.destructiveText,
        variant === 'outline' && styles.outlineText,
      ].filter(Boolean)}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    minWidth: 20,
  },
  // Variants
  default: {
    backgroundColor: '#3B82F6',
    borderColor: 'transparent',
  },
  defaultText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  secondary: {
    backgroundColor: '#F3F4F6',
    borderColor: 'transparent',
  },
  secondaryText: {
    color: '#111827',
    fontSize: 12,
    fontWeight: '500',
  },
  destructive: {
    backgroundColor: '#EF4444',
    borderColor: 'transparent',
  },
  destructiveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  outlineText: {
    color: '#111827',
    fontSize: 12,
    fontWeight: '500',
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
  },
});