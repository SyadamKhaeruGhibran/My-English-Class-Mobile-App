// app/components/ui/Avatar.tsx
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface AvatarProps {
  size?: number;
  style?: any;
}

interface AvatarImageProps {
  source: any;
  alt?: string;
  style?: any;
}

interface AvatarFallbackProps {
  children: string;
  style?: any;
}

export function Avatar({ 
  size = 40, 
  style,
  children 
}: React.PropsWithChildren<AvatarProps>) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }, style]}>
      {children}
    </View>
  );
}

export function AvatarImage({ 
  source, 
  alt = "Avatar", 
  style 
}: AvatarImageProps) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return null; // Biarkan fallback menangani
  }

  return (
    <Image
      source={source}
      style={[styles.image, style]}
      onError={() => setImageError(true)}
      accessibilityLabel={alt}
    />
  );
}

export function AvatarFallback({ 
  children, 
  style 
}: AvatarFallbackProps) {
  // Ambil 1-2 huruf pertama dari nama
  const initials = children
    .split(' ')
    .map(part => part[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <View style={[styles.fallback, style]}>
      <Text style={styles.fallbackText}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    backgroundColor: '#E5E7EB',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
});