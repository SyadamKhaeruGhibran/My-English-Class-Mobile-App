// app/components/ui/Command.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from 'react-native';

interface CommandItem {
  id: string;
  label: string;
  keywords?: string[];
  icon?: string;
  shortcut?: string;
}

interface CommandProps {
  items: CommandItem[];
  onSelect: (item: CommandItem) => void;
  placeholder?: string;
}

interface CommandDialogProps {
  visible: boolean;
  title?: string;
  description?: string;
  items: CommandItem[];
  onSelect: (item: CommandItem) => void;
  onClose: () => void;
  placeholder?: string;
}

export function Command({ 
  items, 
  onSelect, 
  placeholder = "Search..." 
}: CommandProps) {
  const [search, setSearch] = useState('');

  const filteredItems = items.filter(item =>
    item.label.toLowerCase().includes(search.toLowerCase()) ||
    (item.keywords && item.keywords.some(k => k.toLowerCase().includes(search.toLowerCase())))
  );

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.input}
          value={search}
          onChangeText={setSearch}
          placeholder={placeholder}
          autoFocus
        />
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => onSelect(item)}
          >
            {item.icon && <Text style={styles.itemIcon}>{item.icon}</Text>}
            <Text style={styles.itemLabel}>{item.label}</Text>
            {item.shortcut && <Text style={styles.itemShortcut}>{item.shortcut}</Text>}
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No results found</Text>
          </View>
        }
        style={styles.list}
      />
    </View>
  );
}

export function CommandDialog({
  visible,
  title = "Command Palette",
  description = "Search for a command to run...",
  items,
  onSelect,
  onClose,
  placeholder,
}: CommandDialogProps) {
  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>
          
          <Command
            items={items}
            onSelect={(item) => {
              onSelect(item);
              onClose();
            }}
            placeholder={placeholder}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dialog: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '100%',
    maxWidth: 500,
    maxHeight: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    padding: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  searchIcon: {
    fontSize: 16,
    color: '#9CA3AF',
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    padding: 0,
  },
  list: {
    flex: 1,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  itemIcon: {
    fontSize: 16,
    color: '#6B7280',
    marginRight: 12,
    minWidth: 16,
  },
  itemLabel: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },
  itemShortcut: {
    fontSize: 12,
    color: '#9CA3AF',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  emptyContainer: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
});