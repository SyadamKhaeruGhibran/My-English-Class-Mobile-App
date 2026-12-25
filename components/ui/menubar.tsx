// app/components/ui/Menubar.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';

interface MenubarItem {
  id: string;
  label: string;
  icon?: string;
  destructive?: boolean;
  disabled?: boolean;
  shortcut?: string;
  checked?: boolean;
  submenu?: MenubarItem[];
}

interface MenubarProps {
  items: MenubarItem[];
  style?: any;
}

export function Menubar({ 
  items, 
  style 
}: MenubarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <View style={[styles.menubar, style]}>
      {items.map((item) => (
        <MenubarTrigger
          key={item.id}
          item={item}
          isOpen={openMenu === item.id}
          onOpen={() => setOpenMenu(item.id)}
          onClose={() => setOpenMenu(null)}
        />
      ))}
    </View>
  );
}

interface MenubarTriggerProps {
  item: MenubarItem;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

function MenubarTrigger({
  item,
  isOpen,
  onOpen,
  onClose,
}: MenubarTriggerProps) {
  if (item.submenu && item.submenu.length > 0) {
    return (
      <>
        <TouchableOpacity
          style={[styles.trigger, isOpen && styles.triggerActive]}
          onPress={onOpen}
          activeOpacity={0.8}
        >
          <Text style={styles.triggerText}>{item.label}</Text>
          <Text style={styles.chevron}>▶</Text>
        </TouchableOpacity>

        <MenubarContent
          visible={isOpen}
          items={item.submenu}
          onClose={onClose}
        />
      </>
    );
  }

  return (
    <TouchableOpacity
      style={styles.trigger}
      onPress={() => {
        // Handle action for simple item
        console.log('Selected:', item.id);
      }}
      activeOpacity={0.8}
    >
      <Text style={styles.triggerText}>{item.label}</Text>
    </TouchableOpacity>
  );
}

interface MenubarContentProps {
  visible: boolean;
  items: MenubarItem[];
  onClose: () => void;
}

function MenubarContent({
  visible,
  items,
  onClose,
}: MenubarContentProps) {
  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.overlay} onPress={onClose}>
        <View style={styles.content}>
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
                  console.log('Selected:', item.id);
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
  menubar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    height: 36,
  },
  trigger: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  triggerActive: {
    backgroundColor: '#F3F4F6',
  },
  triggerText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  chevron: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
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