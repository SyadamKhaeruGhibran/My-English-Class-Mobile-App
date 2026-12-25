// app/components/ui/RadioGroup.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface RadioGroupItem {
  value: string;
  label: string;
}

interface RadioGroupProps {
  items: RadioGroupItem[];
  value: string;
  onValueChange: (value: string) => void;
  style?: any;
}

export function RadioGroup({ 
  items, 
  value, 
  onValueChange, 
  style 
}: RadioGroupProps) {
  return (
    <View style={[styles.container, style]}>
      {items.map((item) => (
        <RadioGroupItem
          key={item.value}
          item={item}
          selected={value === item.value}
          onPress={() => onValueChange(item.value)}
        />
      ))}
    </View>
  );
}

interface RadioGroupItemProps {
  item: RadioGroupItem;
  selected: boolean;
  onPress: () => void;
}

function RadioGroupItem({ 
  item, 
  selected, 
  onPress 
}: RadioGroupItemProps) {
  return (
    <TouchableOpacity
      style={styles.item}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <View style={styles.radioInner} />}
      </View>
      <Text style={styles.label}>{item.label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: '#3B82F6',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
  },
  label: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
});