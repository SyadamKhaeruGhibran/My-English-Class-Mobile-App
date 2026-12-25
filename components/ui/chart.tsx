// app/components/ui/Chart.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LineChart, BarChart } from 'react-native-svg-charts';

interface ChartConfig {
  [key: string]: {
    label?: string;
    color?: string;
  };
}

interface ChartProps {
  type: 'line' | 'bar';
  data: number[];
  config: ChartConfig;
  style?: any;
}

export function Chart({ 
  type = 'line', 
  data, 
  config, 
  style 
}: ChartProps) {
  // Ambil warna pertama dari config
  const colors = Object.values(config).map(item => item.color || '#3B82F6');
  const chartColor = colors[0] || '#3B82F6';

  // Validasi data
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <View style={[styles.placeholder, style]}>
        <Text style={styles.placeholderText}>No data available</Text>
      </View>
    );
  }

  if (type === 'line') {
    return (
      <LineChart
        style={[{ height: 200 }, style]}
        data={data}
        svg={{ stroke: chartColor, strokeWidth: 2 }}
        contentInset={{ top: 20, bottom: 20 }}
      />
    );
  }

  return (
    <BarChart
      style={[{ height: 200 }, style]}
      data={data}
      svg={{ fill: chartColor }}
      contentInset={{ top: 20, bottom: 20 }}
    />
  );
}

export function ChartLegendContent({ 
  config, 
  style 
}: { 
  config: ChartConfig; 
  style?: any; 
}) {
  return (
    <View style={[styles.legend, style]}>
      {Object.entries(config).map(([key, item]) => (
        <View key={key} style={styles.legendItem}>
          <View 
            style={[
              styles.legendColor, 
              { backgroundColor: item.color || '#3B82F6' }
            ]} 
          />
          <Text style={styles.legendLabel}>{item.label || key}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  placeholderText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
});