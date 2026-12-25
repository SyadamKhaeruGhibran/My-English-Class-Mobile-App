// app/components/ui/Sheet.tsx
import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Animated,
  StyleSheet,
} from 'react-native';

interface SheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  description?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  style?: any;
}

export function Sheet({
  visible,
  onClose,
  children,
  title,
  description,
  side = 'right',
  style,
}: SheetProps) {
  const slideAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (visible) {
      // Reset position berdasarkan side
      let initialValue = 0;
      if (side === 'right') initialValue = 300;
      if (side === 'left') initialValue = -300;
      if (side === 'top') initialValue = -300;
      if (side === 'bottom') initialValue = 300;
      
      slideAnim.setValue(initialValue);
      
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 200,
        friction: 20,
      }).start();
    } else {
      // Animate out
      let finalValue = 0;
      if (side === 'right') finalValue = 300;
      if (side === 'left') finalValue = -300;
      if (side === 'top') finalValue = -300;
      if (side === 'bottom') finalValue = 300;
      
      Animated.timing(slideAnim, {
        toValue: finalValue,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, side]);

  // Get transform berdasarkan side
  const getTransform = () => {
    if (side === 'right') return [{ translateX: slideAnim }];
    if (side === 'left') return [{ translateX: slideAnim }];
    if (side === 'top') return [{ translateY: slideAnim }];
    if (side === 'bottom') return [{ translateY: slideAnim }];
    return [{ translateX: slideAnim }];
  };

  // Get container style berdasarkan side
  const getContainerStyle = () => {
    const baseStyle = [
      styles.sheet,
      side === 'right' && styles.sheetRight,
      side === 'left' && styles.sheetLeft,
      side === 'top' && styles.sheetTop,
      side === 'bottom' && styles.sheetBottom,
      style,
    ];
    
    return baseStyle;
  };

  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.overlay} onTouchStart={onClose}>
        <Animated.View
          style={[getContainerStyle(), { transform: getTransform() }]}
        >
          {/* Header */}
          {(title || description) && (
            <View style={styles.header}>
              {title && <Text style={styles.title}>{title}</Text>}
              {description && <Text style={styles.description}>{description}</Text>}
            </View>
          )}

          {/* Content */}
          <View style={styles.content}>
            {children}
          </View>

          {/* Close Button */}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
            activeOpacity={0.8}
          >
            <Text style={styles.closeIcon}>×</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    position: 'absolute',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 12,
  },
  sheetRight: {
    right: 0,
    top: 0,
    bottom: 0,
    width: '75%',
    maxWidth: 400,
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
  },
  sheetLeft: {
    left: 0,
    top: 0,
    bottom: 0,
    width: '75%',
    maxWidth: 400,
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
  },
  sheetTop: {
    top: 0,
    left: 0,
    right: 0,
    height: 'auto',
    maxHeight: '75%',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  sheetBottom: {
    bottom: 0,
    left: 0,
    right: 0,
    height: 'auto',
    maxHeight: '75%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  header: {
    padding: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  closeIcon: {
    fontSize: 20,
    color: '#9CA3AF',
    fontWeight: '600',
  },
});