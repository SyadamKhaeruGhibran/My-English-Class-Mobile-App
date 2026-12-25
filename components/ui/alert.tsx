// app/components/ui/Alert.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface AlertProps {
  children: React.ReactNode;
  variant?: 'default' | 'destructive';
  style?: any;
}

interface AlertTitleProps {
  children: React.ReactNode;
  style?: any;
}

interface AlertDescriptionProps {
  children: React.ReactNode;
  style?: any;
}

export function Alert({ 
  children, 
  variant = 'default',
  style 
}: AlertProps) {
  return (
    <View style={[styles.alert, styles[variant], style]}>
      {children}
    </View>
  );
}

export function AlertTitle({ 
  children,
  style 
}: AlertTitleProps) {
  return (
    <Text style={[styles.title, style]}>
      {children}
    </Text>
  );
}

export function AlertDescription({ 
  children,
  style 
}: AlertDescriptionProps) {
  return (
    <Text style={[styles.description, style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  alert: {
    width: '100%',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'column',
    gap: 4,
  },
  default: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
  },
  destructive: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  title: {
    fontWeight: '600',
    fontSize: 14,
    color: '#111827',
    lineHeight: 20,
  },
  description: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
});