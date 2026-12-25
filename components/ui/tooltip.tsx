// app/components/ui/Tooltip.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  delayDuration?: number;
  style?: any;
}

export default function Tooltip({
  content,
  children,
  delayDuration = 500,
  style,
}: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState<number | null>(null); // ✅ Perbaiki tipe ini

  const showTooltip = () => {
    const id = setTimeout(() => {
      setVisible(true);
    }, delayDuration);
    setTimeoutId(id as unknown as number); // ✅ Cast ke number
  };

  const hideTooltip = () => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      setTimeoutId(null);
    }
    setVisible(false);
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
    };
  }, [timeoutId]);

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        onPressIn={showTooltip}
        onPressOut={hideTooltip}
        onLongPress={showTooltip}
        activeOpacity={1}
      >
        {children}
      </TouchableOpacity>
      
      {visible && (
        <View style={styles.tooltip}>
          <Text style={styles.tooltipText}>{content}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  tooltip: {
    position: 'absolute',
    backgroundColor: '#3B82F6', // bg-primary
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    bottom: 40, // Tampilkan di atas elemen
    left: '50%',
    transform: [{ translateX: -50 }],
    zIndex: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 8,
  },
  tooltipText: {
    color: '#FFFFFF', // text-primary-foreground
    fontSize: 12,
    fontWeight: '500',
  },
});