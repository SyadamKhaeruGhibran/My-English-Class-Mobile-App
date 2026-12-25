// app/components/ui/DropdownMenu.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';

interface DropdownMenuItem {
  id: string;
  label: string;
  icon?: string;
  destructive?: boolean;
  disabled?: boolean;
  shortcut?: string;
  checked?: boolean;
}

interface DropdownMenuProps {
  items: DropdownMenuItem[];
  visible: boolean;
  onClose: () => void;
  onSelect: (item: DropdownMenuItem) => void;
  style?: any;
}

export function DropdownMenu({
  items,
  visible,
  onClose,
  onSelect,
  style,
}: DropdownMenuProps) {
  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.overlay} onPress={onClose}>
        <View style={[styles.menu, style]}>
          {items.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.item,
                item.destructive && styles.itemDestructive,
                item.disabled && styles.itemDisabled,
              ]}
              onPress={() => {
                if (!item.disabled) {
                  onSelect(item);
                  onClose();
                }
              }}
              disabled={item.disabled}
            >
              {item.checked && <Text style={styles.checkIcon}>✓</Text>}
              {item.icon && !item.checked && <Text style={styles.itemIcon}>{item.icon}</Text>}
              <Text
                style={[
                  styles.itemLabel,
                  item.destructive && styles.itemLabelDestructive,
                ]}
              >
                {item.label}
              </Text>
              {item.shortcut && (
                <Text style={styles.itemShortcut}>{item.shortcut}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 60,
    paddingRight: 16,
  },
  menu: {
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
  itemDestructive: {
    backgroundColor: '#FEF2F2',
  },
  itemDisabled: {
    opacity: 0.5,
  },
  checkIcon: {
    fontSize: 16,
    color: '#3B82F6',
    marginRight: 12,
    minWidth: 16,
  },
  itemIcon: {
    fontSize: 16,
    color: '#6B7280',
    marginRight: 12,
    minWidth: 16,
  },
  itemLabel: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  itemLabelDestructive: {
    color: '#EF4444',
  },
  itemShortcut: {
    fontSize: 12,
    color: '#9CA3AF',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
});