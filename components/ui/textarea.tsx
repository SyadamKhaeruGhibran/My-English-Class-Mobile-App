// app/components/ui/Textarea.tsx
import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

interface TextareaProps {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  editable?: boolean;
  maxLength?: number;
  style?: any;
  numberOfLines?: number;
}

export default function Textarea({
  value,
  onChangeText,
  placeholder,
  editable = true,
  maxLength,
  style,
  numberOfLines = 4,
}: TextareaProps) {
  return (
    <TextInput
      style={[styles.textarea, !editable && styles.textareaDisabled, style]}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      editable={editable}
      maxLength={maxLength}
      multiline={true}
      numberOfLines={numberOfLines}
      textAlignVertical="top"
      autoCapitalize="sentences"
      autoCorrect={true}
    />
  );
}

const styles = StyleSheet.create({
  textarea: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    minHeight: 64,
    textAlignVertical: 'top',
  },
  textareaDisabled: {
    opacity: 0.5,
  },
});