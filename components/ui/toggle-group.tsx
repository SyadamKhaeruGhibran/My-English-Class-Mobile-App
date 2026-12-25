// app/components/ui/ToggleGroup.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Define styles FIRST
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  
  // Size variants
  sizeSm: {
    height: 32,
    paddingHorizontal: 12,
  },
  sizeDefault: {
    height: 36,
    paddingHorizontal: 16,
  },
  sizeLg: {
    height: 40,
    paddingHorizontal: 20,
  },
  
  // Variant styles
  variantDefault: {
    backgroundColor: '#F3F4F6',
    borderColor: '#F3F4F6',
  },
  variantDefaultSelected: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  variantOutline: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
  },
  variantOutlineSelected: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
  },
  
  // Item styles
  item: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
  },
  firstItem: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  lastItem: {
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  itemText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
});

interface ToggleItem {
  value: string;
  label: string;
}

interface ToggleGroupProps {
  items: ToggleItem[];
  type?: 'single' | 'multiple';
  value?: string | string[];
  onValueChange: (value: string | string[]) => void;
  variant?: 'default' | 'outline';
  size?: 'sm' | 'default' | 'lg';
  style?: any;
}

export function ToggleGroup({
  items,
  type = 'single',
  value,
  onValueChange,
  variant = 'default',
  size = 'default',
  style,
}: ToggleGroupProps) {
  const [internalValue, setInternalValue] = useState<string | string[]>(
    value || (type === 'single' ? '' : [])
  );

  const isSelected = (itemValue: string): boolean => {
    if (type === 'single') {
      return (value || internalValue) === itemValue;
    }
    return (value || internalValue).includes(itemValue);
  };

  const handlePress = (itemValue: string) => {
    let newValue: string | string[];

    if (type === 'single') {
      newValue = itemValue;
    } else {
      const currentValues = value || internalValue;

      if (Array.isArray(currentValues)) {
        if (currentValues.includes(itemValue)) {
          newValue = currentValues.filter(v => v !== itemValue);
        } else {
          newValue = [...currentValues, itemValue];
        }
      } else {
        // Jika bukan array (single selection)
        newValue = itemValue;
      }
    }

    if (!value) {
      setInternalValue(newValue);
    }
    onValueChange(newValue);
  };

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
  const getVariantStyles = (isSelected: boolean) => {
    if (variant === 'outline') {
      return isSelected 
        ? [styles.variantOutlineSelected, getSizeStyles()]
        : [styles.variantOutline, getSizeStyles()];
    }
    return isSelected 
      ? [styles.variantDefaultSelected, getSizeStyles()]
      : [styles.variantDefault, getSizeStyles()];
  };

  return (
    <View style={[styles.container, style]}>
      {items.map((item, index) => (
        <TouchableOpacity
          key={item.value}
          style={[
            styles.item,
            getVariantStyles(isSelected(item.value)),
            index === 0 && styles.firstItem,
            index === items.length - 1 && styles.lastItem,
          ]}
          onPress={() => handlePress(item.value)}
          activeOpacity={0.8}
        >
          <Text style={styles.itemText}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}