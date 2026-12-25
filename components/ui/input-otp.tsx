// app/components/ui/InputOTP.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Animated,
} from 'react-native';

interface InputOTPProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function InputOTP({
  length = 6,
  value,
  onChange,
  disabled = false,
}: InputOTPProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const caretOpacity = useRef(new Animated.Value(1)).current;
  const inputRefs = useRef<(TextInput | null)[]>([]);

  // Animasi caret blink
  useEffect(() => {
    const blink = () => {
      Animated.sequence([
        Animated.timing(caretOpacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(caretOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(blink);
    };
    blink();

    return () => {
      caretOpacity.stopAnimation(); // ✅ Benar: panggil pada instance
    };
  }, []);

  const handleTextChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, length);
    onChange(cleaned);
    if (cleaned.length > value.length) {
      const nextIndex = Math.min(cleaned.length, length - 1);
      setActiveIndex(nextIndex);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && value[index] === '' && index > 0) {
      const prevIndex = index - 1;
      setActiveIndex(prevIndex);
      inputRefs.current[prevIndex]?.focus();
      const newValue = value.slice(0, -1);
      onChange(newValue);
    }
  };

  const slots = Array.from({ length }).map((_, index) => ({
    char: value[index] || '',
    isActive: index === activeIndex,
    hasFakeCaret: index === activeIndex && value.length <= index,
  }));

  return (
    <View style={styles.container}>
      {slots.map((slot, index) => (
        <View
          key={index}
          style={[
            styles.slot,
            slot.isActive && styles.slotActive,
            disabled && styles.slotDisabled,
          ]}
        >
          <Text style={styles.slotText}>{slot.char}</Text>
          
          {/* Fake Caret */}
          {slot.hasFakeCaret && !disabled && (
            <Animated.View
              style={[
                styles.caret,
                { opacity: caretOpacity },
              ]}
            />
          )}
          
          {/* Hidden TextInput */}
          <TextInput
            ref={(ref) => {
              inputRefs.current[index] = ref; // ✅ Aman karena tipe sudah didefinisikan
            }}
            value={slot.char}
            onChangeText={(text) => {
              if (text === '') return;
              const newValue = value.slice(0, index) + text + value.slice(index + 1);
              handleTextChange(newValue);
            }}
            onKeyPress={({ nativeEvent }) => handleKeyPress(index, nativeEvent.key)}
            onFocus={() => setActiveIndex(index)}
            onBlur={() => {
              if (value.length === length) setActiveIndex(-1);
            }}
            keyboardType="numeric"
            maxLength={1}
            style={styles.hiddenInput}
            editable={!disabled}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  slot: {
    width: 40,
    height: 40,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  slotActive: {
    borderColor: '#3B82F6',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  slotDisabled: {
    opacity: 0.5,
  },
  slotText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  caret: {
    position: 'absolute',
    bottom: 8,
    width: 2,
    height: 16,
    backgroundColor: '#111827',
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
});