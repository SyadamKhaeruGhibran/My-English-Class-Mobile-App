// app/components/ui/Table.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  table: {
    minWidth: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tableBody: {
    // Body styling
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 8,
  },
  tableCell: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 100,
    justifyContent: 'center',
  },
  tableHeaderCell: {
    backgroundColor: '#F9FAFB',
  },
  cellText: {
    fontSize: 14,
    color: '#111827',
  },
  headerCellText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
  },
  tableCaption: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 16,
    textAlign: 'center',
  },
});

interface TableProps {
  children: React.ReactNode;
  style?: any;
}

export function Table({ children, style }: TableProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={[styles.table, style]}>
        {children}
      </View>
    </ScrollView>
  );
}

interface TableHeaderProps {
  children: React.ReactNode;
  style?: any;
}

export function TableHeader({ children, style }: TableHeaderProps) {
  return (
    <View style={[styles.tableHeader, style]}>
      {children}
    </View>
  );
}

interface TableBodyProps {
  children: React.ReactNode;
  style?: any;
}

export function TableBody({ children, style }: TableBodyProps) {
  return (
    <View style={[styles.tableBody, style]}>
      {children}
    </View>
  );
}

interface TableRowProps {
  children: React.ReactNode;
  style?: any;
  onPress?: () => void;
}

export function TableRow({ children, style, onPress }: TableRowProps) {
  const RowComponent = onPress ? TouchableOpacity : View;
  
  return (
    <RowComponent
      style={[styles.tableRow, style]}
      onPress={onPress}
      activeOpacity={onPress ? 0.8 : 1}
    >
      {children}
    </RowComponent>
  );
}

interface TableCellProps {
  children: React.ReactNode;
  header?: boolean;
  style?: any;
}

export function TableCell({ children, header = false, style }: TableCellProps) {
  return (
    <View style={[styles.tableCell, header && styles.tableHeaderCell, style]}>
      <Text style={[styles.cellText, header && styles.headerCellText]}>
        {children}
      </Text>
    </View>
  );
}

interface TableCaptionProps {
  children: React.ReactNode;
  style?: any;
}

export function TableCaption({ children, style }: TableCaptionProps) {
  return (
    <Text style={[styles.tableCaption, style]}>{children}</Text>
  );
}