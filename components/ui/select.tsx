// app/components/ui/Select.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';

interface SelectItem {
  value: string;
  label: string;
}

interface SelectProps {
  items: SelectItem[];
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  size?: 'sm' | 'default';
  style?: any;
}

export default function Select({
  items,
  value,
  onValueChange,
  placeholder = 'Select an option',
  size = 'default',
  style,
}: SelectProps) {
  const [visible, setVisible] = useState(false);
  const selectedLabel = items.find(item => item.value === value)?.label || placeholder;

  return (
    <>
      <TouchableOpacity
        style={[
          styles.trigger,
          size === 'sm' && styles.triggerSm,
          style
        ]}
        onPress={() => setVisible(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.triggerText}>
          {selectedLabel}
        </Text>
        <Text style={styles.chevron}>▼</Text>
      </TouchableOpacity>

      <Modal
        transparent={true}
        visible={visible}
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableOpacity 
          style={styles.overlay} 
          onPress={() => setVisible(false)}
          activeOpacity={1}
        >
          <View style={styles.content}>
            {items.map((item) => (
              <TouchableOpacity
                key={item.value}
                style={[
                  styles.item,
                  value === item.value && styles.itemSelected
                ]}
                onPress={() => {
                  onValueChange(item.value);
                  setVisible(false);
                }}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.itemText,
                  value === item.value && styles.itemTextSelected
                ]}>
                  {item.label}
                </Text>
                {value === item.value && (
                  <Text style={styles.checkIcon}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 36,
  },
  triggerSm: {
    height: 32,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  triggerText: {
    fontSize: 14,
    color: '#111827',
    flex: 1,
  },
  chevron: {
    fontSize: 16,
    color: '#9CA3AF',
    marginLeft: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 60,
    paddingRight: 16,
  },
  content: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    minWidth: 160,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  itemSelected: {
    backgroundColor: '#F3F4F6',
  },
  itemText: {
    fontSize: 14,
    color: '#111827',
    flex: 1,
  },
  itemTextSelected: {
    color: '#3B82F6',
    fontWeight: '500',
  },
  checkIcon: {
    fontSize: 16,
    color: '#3B82F6',
  },
});