// app/components/ui/Slider.tsx
import React from 'react';
import Slider from '@react-native-community/slider';
import { StyleSheet } from 'react-native';

interface SliderProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  style?: any;
}

export default function SliderComponent({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  style,
}: SliderProps) {
  return (
    <Slider
      style={[styles.slider, style]}
      value={value}
      onValueChange={onValueChange}
      minimumValue={min}
      maximumValue={max}
      step={step}
      disabled={disabled}
      minimumTrackTintColor="#3B82F6" // bg-primary
      maximumTrackTintColor="#E5E7EB" // bg-muted
      thumbTintColor="#3B82F6" // bg-primary
      // thumbStyle TIDAK didukung - dihapus
    />
  );
}

const styles = StyleSheet.create({
  slider: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
  },
  // Hapus styles.thumb karena tidak digunakan
});