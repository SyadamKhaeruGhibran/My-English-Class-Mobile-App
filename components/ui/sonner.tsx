// app/components/ui/Toaster.tsx
import React from 'react';
import Toast, { BaseToast } from 'react-native-toast-message';

// Custom toast types
const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: '#10B981' }}
      contentContainerStyle={{ paddingHorizontal: 16 }}
      text1Style={{
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
      }}
      text2Style={{
        fontSize: 12,
        color: '#6B7280',
      }}
    />
  ),
  error: (props: any) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: '#EF4444' }}
      contentContainerStyle={{ paddingHorizontal: 16 }}
      text1Style={{
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
      }}
      text2Style={{
        fontSize: 12,
        color: '#6B7280',
      }}
    />
  ),
  info: (props: any) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: '#3B82F6' }}
      contentContainerStyle={{ paddingHorizontal: 16 }}
      text1Style={{
        fontSize: 14,
        fontWeight: '600',
        color: '#111827',
      }}
      text2Style={{
        fontSize: 12,
        color: '#6B7280',
      }}
    />
  ),
};

function BaseToastComponent(props: any) {
  return (
    <BaseToast
      {...props}
      style={[
        {
          backgroundColor: '#FFFFFF',
          borderLeftWidth: 4,
          height: 60,
          borderRadius: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 4,
        },
        props.style,
      ]}
      contentContainerStyle={[
        { paddingHorizontal: 16 },
        props.contentContainerStyle,
      ]}
      text1Style={[
        { fontSize: 14, fontWeight: '600', color: '#111827' },
        props.text1Style,
      ]}
      text2Style={[
        { fontSize: 12, color: '#6B7280' },
        props.text2Style,
      ]}
    />
  );
}

// Export komponen Toaster
export function Toaster() {
  return <Toast config={toastConfig} />;
}

// Export fungsi helper untuk menampilkan toast
export const showToast = Toast.show;
export const hideToast = Toast.hide;