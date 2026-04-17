import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../constants/Theme';

const CATEGORIES = ['All', 'Voice Chat', 'Video Chat', 'Gaming', 'Education'];

interface CategoryFiltersProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryFilters: React.FC<CategoryFiltersProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContainer}
    >
      {CATEGORIES.map((category) => {
        const isSelected = selectedCategory === category;
        
        if (isSelected) {
          return (
            <Pressable key={category} onPress={() => onSelectCategory(category)}>
              <LinearGradient
                colors={[Theme.colors.primary, Theme.colors.primaryDim]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.pill, styles.pillSelected]}
              >
                <Text style={[styles.text, styles.textSelected]}>{category}</Text>
              </LinearGradient>
            </Pressable>
          );
        }

        return (
          <Pressable 
            key={category} 
            style={({ pressed }) => [
              styles.pill, 
              styles.pillUnselected,
              pressed && styles.pillPressed
            ]}
            onPress={() => onSelectCategory(category)}
          >
            <Text style={[styles.text, styles.textUnselected]}>{category}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: Theme.spacing.md,
    paddingBottom: Theme.spacing.sm,
    gap: 12,
  },
  pill: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: Theme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillSelected: {
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  pillUnselected: {
    backgroundColor: Theme.colors.surfaceVariant,
  },
  pillPressed: {
    backgroundColor: Theme.colors.surfaceBright,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
  textSelected: {
    color: Theme.colors.onPrimary,
  },
  textUnselected: {
    color: Theme.colors.onSurfaceVariant,
    fontWeight: '500',
  },
});
