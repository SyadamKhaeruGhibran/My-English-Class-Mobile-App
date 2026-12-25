// app/components/ui/Sidebar.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Sheet } from './sheet'; // Sesuaikan path jika perlu

interface SidebarItem {
  id: string;
  label: string;
  icon?: string;
  badge?: string;
  active?: boolean;
  onPress?: () => void;
}

interface SidebarProps {
  items: SidebarItem[];
  title?: string;
  footerContent?: React.ReactNode;
  style?: any;
}

export function Sidebar({ 
  items, 
  title, 
  footerContent, 
  style 
}: SidebarProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [visible, setVisible] = useState(false);

  // Deteksi mobile berdasarkan lebar layar
  useEffect(() => {
    const { width } = Dimensions.get('window');
    setIsMobile(width < 768);
  }, []);

  if (isMobile) {
    return (
      <>
        <TouchableOpacity
          style={styles.mobileTrigger}
          onPress={() => setVisible(true)}
        >
          <Text>☰</Text>
        </TouchableOpacity>

        <Sheet
          visible={visible}
          onClose={() => setVisible(false)}
          title={title}
          side="left"
        >
          <View style={styles.mobileContent}>
            {items.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.mobileItem,
                  item.active && styles.mobileItemActive
                ]}
                onPress={() => {
                  item.onPress?.();
                  setVisible(false);
                }}
              >
                <Text>{item.icon}</Text>
                <Text style={styles.mobileItemText}>{item.label}</Text>
                {item.badge && (
                  <View style={styles.mobileBadge}>
                    <Text style={styles.mobileBadgeText}>{item.badge}</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
            
            {footerContent && (
              <View style={styles.mobileFooter}>
                {footerContent}
              </View>
            )}
          </View>
        </Sheet>
      </>
    );
  }

  // Desktop sidebar
  return (
    <View style={[styles.sidebar, style]}>
      {title && <Text style={styles.title}>{title}</Text>}
      
      <View style={styles.content}>
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.item,
              item.active && styles.itemActive
            ]}
            onPress={item.onPress}
          >
            <Text>{item.icon}</Text>
            <Text style={styles.itemText}>{item.label}</Text>
            {item.badge && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.badge}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {footerContent && (
        <View style={styles.footer}>
          {footerContent}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Mobile
  mobileTrigger: {
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  mobileContent: {
    flex: 1,
    gap: 8,
  },
  mobileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  mobileItemActive: {
    backgroundColor: '#EFF6FF',
  },
  mobileItemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginLeft: 12,
    flex: 1,
  },
  mobileBadge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  mobileBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  mobileFooter: {
    marginTop: 'auto',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },

  // Desktop
  sidebar: {
    width: 256, // 16rem
    backgroundColor: '#FFFFFF',
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
    padding: 16,
    height: '100%',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 24,
  },
  content: {
    flex: 1,
    gap: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
  },
  itemActive: {
    backgroundColor: '#EFF6FF',
  },
  itemText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginLeft: 12,
    flex: 1,
  },
  badge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
});