// app/components/ui/Breadcrumb.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface BreadcrumbProps {
  items: Array<{
    label: string;
    onPress?: () => void;
    isCurrent?: boolean;
  }>;
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <View style={styles.container}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        
        return (
          <View key={index} style={styles.itemContainer}>
            {item.isCurrent || !item.onPress ? (
              <Text style={[styles.text, styles.currentPage]}>{item.label}</Text>
            ) : (
              <TouchableOpacity onPress={item.onPress}>
                <Text style={styles.text}>{item.label}</Text>
              </TouchableOpacity>
            )}
            
            {!isLast && (
              <Text style={styles.separator}>›</Text>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 14,
    color: '#6B7280',
  },
  currentPage: {
    color: '#111827',
    fontWeight: '500',
  },
  separator: {
    fontSize: 14,
    color: '#9CA3AF',
    paddingHorizontal: 4,
  },
});