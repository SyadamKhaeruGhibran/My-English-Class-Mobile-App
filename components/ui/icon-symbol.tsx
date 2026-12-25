// app/components/ui/IconSymbol.tsx
import React from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StyleProp, TextStyle } from 'react-native';

// Mapping SF Symbols → Material Icons
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'person.fill': 'person',
  'book.fill': 'book',
  'settings.fill': 'settings',
  'search': 'search',
  'checkmark': 'check',
  'xmark': 'close',
  'menu': 'menu',
  'notifications': 'notifications',
  'calendar': 'calendar-today',
  'star.fill': 'star',
  'trophy.fill': 'emoji-events',
  'lock.fill': 'lock',
  'mail.fill': 'mail',
  'eye': 'visibility',
  'eye.slash': 'visibility-off',
  'plus': 'add',
  'minus': 'remove',
  'info.circle': 'info',
  'question.circle': 'help',
  'trash': 'delete',
  'pencil': 'edit',
  'share': 'share',
  'logout': 'logout',
} as const;

type IconSymbolName = keyof typeof MAPPING;

export interface IconSymbolProps {
  name: IconSymbolName;
  size?: number;
  color: string;
  style?: StyleProp<TextStyle>;
}

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: IconSymbolProps) {
  const materialName = MAPPING[name];
  return (
    <MaterialIcons
      name={materialName}
      size={size}
      color={color}
      style={style}
    />
  );
}