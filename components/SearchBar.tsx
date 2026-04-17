import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Theme } from '../constants/Theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChangeText }) => {
  return (
    <View style={styles.container}>
      <MaterialIcons 
        name="search" 
        size={24} 
        color={Theme.colors.outline} 
        style={styles.icon} 
      />
      <TextInput
        style={styles.input}
        placeholder="Search by name..."
        placeholderTextColor={Theme.colors.outlineVariant}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surfaceContainerLowest,
    borderRadius: Theme.borderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(66, 72, 85, 0.15)', // outlineVariant with low opacity
    paddingHorizontal: Theme.spacing.md,
    marginHorizontal: Theme.spacing.md,
    height: 56,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: Theme.colors.onSurface,
    fontSize: 16,
    height: '100%',
  },
});
