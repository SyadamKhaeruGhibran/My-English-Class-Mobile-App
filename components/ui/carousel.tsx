// app/components/ui/Carousel.tsx
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface CarouselProps {
  children: React.ReactNode;
  style?: any;
}

interface CarouselItemProps {
  children: React.ReactNode;
  style?: any;
}

export function Carousel({ children, style }: CarouselProps) {
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemWidth = 200; // Sesuaikan dengan ukuran item

  const scrollPrev = () => {
    if (scrollViewRef.current && currentIndex > 0) {
      scrollViewRef.current.scrollTo({
        x: (currentIndex - 1) * itemWidth,
        animated: true,
      });
      setCurrentIndex(currentIndex - 1);
    }
  };

  const scrollNext = () => {
    if (scrollViewRef.current && currentIndex < React.Children.count(children) - 1) {
      scrollViewRef.current.scrollTo({
        x: (currentIndex + 1) * itemWidth,
        animated: true,
      });
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <View style={[styles.container, style]}>
      {/* Tombol Previous */}
      <TouchableOpacity
        style={styles.navButton}
        onPress={scrollPrev}
        disabled={currentIndex === 0}
      >
        <Text style={[styles.navIcon, currentIndex === 0 && styles.navIconDisabled]}>‹</Text>
      </TouchableOpacity>

      {/* ScrollView */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        style={styles.scrollView}
        onScroll={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / itemWidth);
          setCurrentIndex(index);
        }}
        scrollEventThrottle={16}
      >
        {children}
      </ScrollView>

      {/* Tombol Next */}
      <TouchableOpacity
        style={styles.navButton}
        onPress={scrollNext}
        disabled={currentIndex >= React.Children.count(children) - 1}
      >
        <Text style={[styles.navIcon, currentIndex >= React.Children.count(children) - 1 && styles.navIconDisabled]}>›</Text>
      </TouchableOpacity>
    </View>
  );
}

export function CarouselItem({ children, style }: CarouselItemProps) {
  return (
    <View style={[styles.carouselItem, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  navButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  navIcon: {
    fontSize: 20,
    color: '#111827',
    fontWeight: '600',
  },
  navIconDisabled: {
    color: '#9CA3AF',
    opacity: 0.5,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 8,
  },
  carouselItem: {
    width: 200,
    marginRight: 16,
  },
});