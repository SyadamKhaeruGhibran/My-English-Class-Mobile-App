// app/components/ui/Accordion.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function AccordionItem({ 
  title, 
  children, 
  defaultOpen = false 
}: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [animation] = useState(new Animated.Value(defaultOpen ? 1 : 0));
  const [contentHeight, setContentHeight] = useState(0);

  const toggleAccordion = () => {
    if (isOpen) {
      // Tutup
      Animated.timing(animation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    } else {
      // Buka
      Animated.timing(animation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
    setIsOpen(!isOpen);
  };

  const animatedHeight = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, contentHeight],
  });

  return (
    <View style={styles.itemContainer}>
      <TouchableOpacity
        style={styles.trigger}
        onPress={toggleAccordion}
        activeOpacity={0.8}
      >
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.chevron}>{isOpen ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      <Animated.View
        style={[styles.content, { height: animatedHeight }]}
        onLayout={(event) => {
          if (!isOpen) {
            setContentHeight(event.nativeEvent.layout.height);
          }
        }}
      >
        <View style={styles.contentInner}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  trigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  chevron: {
    fontSize: 16,
    color: '#9CA3AF',
    marginLeft: 12,
  },
  content: {
    overflow: 'hidden',
  },
  contentInner: {
    paddingTop: 0,
    paddingBottom: 16,
  },
});