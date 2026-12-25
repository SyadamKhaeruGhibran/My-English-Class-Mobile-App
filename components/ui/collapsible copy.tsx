// app/components/ui/Collapsible.tsx
import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

interface CollapsibleProps {
  children: React.ReactNode;
  style?: any;
}

interface CollapsibleTriggerProps {
  children: React.ReactNode;
  onPress: () => void;
  style?: any;
}

interface CollapsibleContentProps {
  children: React.ReactNode;
  isOpen: boolean;
  style?: any;
}

export function Collapsible({ children, style }: CollapsibleProps) {
  return <View style={[styles.container, style]}>{children}</View>;
}

export function CollapsibleTrigger({
  children,
  onPress,
  style,
}: CollapsibleTriggerProps) {
  return (
    <TouchableOpacity onPress={onPress} style={style}>
      {children}
    </TouchableOpacity>
  );
}

export function CollapsibleContent({
  children,
  isOpen,
  style,
}: CollapsibleContentProps) {
  const [contentHeight, setContentHeight] = useState(0);
  const animation = new Animated.Value(isOpen ? 1 : 0);

  React.useEffect(() => {
    if (isOpen) {
      Animated.timing(animation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(animation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  }, [isOpen]);

  const animatedHeight = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, contentHeight],
  });

  return (
    <Animated.View
      style={[styles.content, { height: animatedHeight }, style]}
      onLayout={(event) => {
        if (!isOpen) {
          setContentHeight(event.nativeEvent.layout.height);
        }
      }}
    >
      <View style={styles.contentInner}>{children}</View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  content: {
    overflow: 'hidden',
  },
  contentInner: {
    paddingTop: 0,
    paddingBottom: 16,
  },
});