// app/components/ui/Button.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  onPress?: () => void;
  disabled?: boolean;
  style?: any;
  textStyle?: any;
}

export default function Button({
  children,
  variant = 'default',
  size = 'default',
  onPress,
  disabled = false,
  style,
  textStyle,
}: ButtonProps) {
  // Size Styles
  const sizeStyles = {
    default: styles.sizeDefault,
    sm: styles.sizeSm,
    lg: styles.sizeLg,
    icon: styles.sizeIcon,
  };

  // Variant Styles
  const variantStyles = {
    default: styles.default,
    destructive: styles.destructive,
    outline: styles.outline,
    secondary: styles.secondary,
    ghost: styles.ghost,
    link: styles.link,
  };

  // Text Styles
  const textVariantStyles = {
    default: styles.defaultText,
    destructive: styles.destructiveText,
    outline: styles.outlineText,
    secondary: styles.secondaryText,
    ghost: styles.ghostText,
    link: styles.linkText,
  };

  const textSizeStyles = {
    default: styles.textSizeDefault,
    sm: styles.textSizeSm,
    lg: styles.textSizeLg,
    icon: styles.textSizeIcon,
  };

  // Base Style
  const baseStyle = [
    styles.button,
    variantStyles[variant],
    sizeStyles[size],
    disabled && styles.disabled,
    style,
  ].filter(Boolean);

  // Base Text Style
  const baseTextStyle = [
    styles.text,
    textVariantStyles[variant],
    textSizeStyles[size],
    disabled && styles.disabledText,
    textStyle,
  ].filter(Boolean);

  return (
    <TouchableOpacity
      style={baseStyle}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      {typeof children === 'string' ? (
        <Text style={baseTextStyle}>{children}</Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    borderWidth: 1,
    borderStyle: 'solid',
  },
  
  // Variants
  default: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  defaultText: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  
  destructive: {
    backgroundColor: '#EF4444',
    borderColor: '#EF4444',
  },
  destructiveText: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  
  outline: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D1D5DB',
  },
  outlineText: {
    color: '#111827',
    fontWeight: '500',
  },
  
  secondary: {
    backgroundColor: '#F3F4F6',
    borderColor: '#F3F4F6',
  },
  secondaryText: {
    color: '#111827',
    fontWeight: '500',
  },
  
  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },
  ghostText: {
    color: '#3B82F6',
    fontWeight: '500',
  },
  
  link: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  linkText: {
    color: '#3B82F6',
    fontWeight: '500',
  },
  
  // Sizes
  sizeDefault: {
    height: 36,
    paddingHorizontal: 16,
  },
  sizeSm: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  sizeLg: {
    height: 40,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  sizeIcon: {
    width: 36,
    height: 36,
    paddingHorizontal: 0,
    borderRadius: 6,
  },
  
  // Text Sizes
  textSizeDefault: {
    fontSize: 14,
  },
  textSizeSm: {
    fontSize: 12,
  },
  textSizeLg: {
    fontSize: 16,
  },
  textSizeIcon: {
    fontSize: 16,
  },
  
  // Disabled
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    // Tidak perlu style khusus
  },
  
  text: {
    fontSize: 14,
    fontWeight: '500',
  },
});