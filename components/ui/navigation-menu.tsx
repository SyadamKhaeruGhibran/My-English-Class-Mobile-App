// app/components/ui/NavigationMenu.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
  StyleSheet,
} from 'react-native';

interface NavigationMenuItem {
  id: string;
  label: string;
  icon?: string;
  href?: string;
  submenu?: NavigationMenuItem[];
}

interface NavigationMenuProps {
  items: NavigationMenuItem[];
  style?: any;
}

export function NavigationMenu({ 
  items, 
  style 
}: NavigationMenuProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <View style={[styles.container, style]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {items.map((item) => (
          <NavigationMenuItemComponent
            key={item.id}
            item={item}
            isOpen={openMenu === item.id}
            onOpen={() => setOpenMenu(item.id)}
            onClose={() => setOpenMenu(null)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

interface NavigationMenuItemComponentProps {
  item: NavigationMenuItem;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

function NavigationMenuItemComponent({
  item,
  isOpen,
  onOpen,
  onClose,
}: NavigationMenuItemComponentProps) {
  if (item.submenu && item.submenu.length > 0) {
    return (
      <>
        <TouchableOpacity
          style={styles.trigger}
          onPress={onOpen}
          activeOpacity={0.8}
        >
          <Text style={styles.triggerText}>{item.label}</Text>
          <Text style={styles.chevron}>▼</Text>
        </TouchableOpacity>

        <NavigationMenuContent
          visible={isOpen}
          items={item.submenu}
          onClose={onClose}
        />
      </>
    );
  }

  return (
    <TouchableOpacity
      style={styles.link}
      onPress={() => {
        // Handle navigation
        console.log('Navigate to:', item.href || item.id);
      }}
      activeOpacity={0.8}
    >
      <Text style={styles.linkText}>{item.label}</Text>
    </TouchableOpacity>
  );
}

interface NavigationMenuContentProps {
  visible: boolean;
  items: NavigationMenuItem[];
  onClose: () => void;
}

function NavigationMenuContent({
  visible,
  items,
  onClose,
}: NavigationMenuContentProps) {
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
              style={styles.submenuItem}
              onPress={() => {
                console.log('Navigate to:', item.href || item.id);
                onClose();
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.submenuItemText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  scrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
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
  link: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingTop: 60,
    paddingLeft: 16,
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
  submenuItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  submenuItemText: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
});