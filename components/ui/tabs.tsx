// app/components/ui/Tabs.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Tab {
  value: string;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  style?: any;
}

export function Tabs({ tabs, style }: TabsProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.value || '');

  return (
    <View style={[styles.container, style]}>
      <View style={styles.tabsList}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.value}
            style={[
              styles.tabTrigger,
              activeTab === tab.value && {
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#E5E7EB',
              },
            ]}
            onPress={() => setActiveTab(tab.value)}
            activeOpacity={0.8}
          >
            <Text style={[
              styles.tabText,
              activeTab === tab.value && styles.tabTextActive
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {/* Render content based on active tab */}
      <View style={styles.content}>
        {tabs.map((tab) => (
          <View 
            key={tab.value} 
            style={[styles.tabsContent, activeTab !== tab.value && styles.hidden]}
          >
            {tab.value === 'lessons' && <LessonsContent />}
            {tab.value === 'progress' && <ProgressContent />}
            {tab.value === 'settings' && <SettingsContent />}
          </View>
        ))}
      </View>
    </View>
  );
}

// Placeholder components - replace with your actual content
function LessonsContent() {
  return <Text>Lessons content</Text>;
}

function ProgressContent() {
  return <Text>Progress content</Text>;
}

function SettingsContent() {
  return <Text>Settings content</Text>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabsList: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
  },
  tabTrigger: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  tabTextActive: {
    color: '#111827',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  tabsContent: {
    flex: 1,
  },
  hidden: {
    display: 'none',
  },
});