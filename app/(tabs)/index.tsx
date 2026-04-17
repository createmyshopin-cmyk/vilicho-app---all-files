import React, { useState } from 'react';
import { View, StyleSheet, FlatList, StatusBar, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { BrowseHeader } from '../../components/BrowseHeader';
import { SearchBar } from '../../components/SearchBar';
import { CategoryFilters } from '../../components/CategoryFilters';
import { HostCard, Host } from '../../components/HostCard';
import { Theme } from '../../constants/Theme';

const MOCK_HOSTS: Host[] = [
  {
    id: '1',
    name: 'Elena R.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6oa7IWqQROMYIH_oTf8gHWoEHGtH7sM-WIfeKbJF_mHezzyBtB1haDpB8tReDaYBELw5ecRtf8634o316QIK_gflr2j16foSQKr9UKwKFEP2VaJwd7WbZW2uONntWMr7LkYQIeYPLaewVrcpl48xvFX4dmRWnLYWx35WCCyKlCxKcSteaMU0qQnB8vBBOubWXRmNs_xiEPgi1laLHzCnD02ok4-TrmLy_J3C5ZpAClr8wHK-hpCKdXhRnITq5JBk0hko2-5tFJW8',
    status: 'online',
    price: '2.5k',
    category: 'Voice Chat',
  },
  {
    id: '2',
    name: 'Marcus T.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1Kb0P21UUi2G0EU6zD62fubxNrbuL8A1VNpGp9ytAkiOMOAS9dQMcPF7P8t-xgcoPnCvLFqNq5jGhRcpqWtRRU804hZiHTr5027r43EOguhVKbN73njOJF5uW2LwMjZKGjuoAnD4fhJdLN6kQyUc5cfzM9_bJYI-6vQs_fY1KRBRhgSJoi3ZoBxzv2vi5ruwuSuXMVYWMeTTTxUHYbKMYJcH5TaiwFR8ZCg07xEe5tg4OkV1MT4NzozHjUL_pELGF6V8EsIDV1A0',
    status: 'busy',
    price: '3.0k',
    category: 'Video Chat',
  },
  {
    id: '3',
    name: 'Sarah J.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSakpcd55ZiDQ91nl6gExszCAZjXu9P5K574Bm-NgH4lX7XEZw9rAsB5jfL_gFwNtbGXyE66qkcBTzdhho_5S5FRs2BJmfGEmh5E2KIiqrRAfWXih9gyCpKOvebRPwXitrRw21Dze4RecfKIkp_n3RrGxAABhAHDZrqviqLS_Uc6dufAcgN7FnFzKltzUPepR6AbxLEL7WwG0Isbf-Is5w2hCMzKiRNnf3wTz5W1Y0GDjR3CbtymXqBS8WzdkV_N5Tg_dCXllkCR4',
    status: 'online',
    price: '1.5k',
    category: 'Gaming',
  },
  {
    id: '4',
    name: 'David L.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBi6PUACWaDiIpYlAtHH3bSxXYxlDJaHSgxUBbiQhRJW2s56iFVGS2vSEBHB5A-lK0SFd02gaxJhQdsGKVXDe0zCz8RjjCl4_uU_nL4oOYWrCt91IprM3beZQpx4Mmns3ojD-_XICOq-xLdgKaBicgIXTq9LSTRZaAajhsnVKWCeylIJF1EeLblDP5VPWLruOtbdac-Zvrph-GqE4N5CFPMTKHW0OjvOGHq8DB4x_1Fi7ZAG3A8UnoJAXoig5Y8VfrZb5sdrbfKPf4',
    status: 'offline',
    price: '4.0k',
    category: 'Education',
  },
  {
    id: '5',
    name: 'Aisha K.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBX9cx8Tn_fZd4G6RawTZQaQSKS-LSixdFrFD6U4O4uPFCDsI_1mtAwwG21lsU1Ej-3vs5JxlLQeNfG84Ajtof5tXJcE2MRQKQp5LyEhMUIsDhZeiQZc5fOUYT5r9pyvd1M_OCkLtg9P-Jzi2-hX6ihs0prFra8jl5BiAqqVQhmflfhHmTp63ynXvthLvSeIjbh1o581_WJVX0eEN74sf8GEJnpw9eTLbhRazG07s128BQ_wkLw9qWVu-mOTYSYcRPhWK4nuJeNQsw',
    status: 'online',
    price: '2.0k',
    category: 'Voice Chat',
  },
  {
    id: '6',
    name: 'Tom H.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjFwWGFy4MeRTDgG4bW63gv5oONdpr2s6iN76Wp9bmCvNEyQ1YeBgp-mezNYQbvQnDjqnOQYxohCJW03WM_EkNQDP1pys6bvbDVdKdpSxUasRHGRoGogtJyUKu4wRA8Sd7VcyJN1l137_JbDIUypt8YLgnH9ZeFC_9Jx3Pkvey3z4lr4IQgG-Gy57jFwYQexklvsPwNCnIL7S4GuT2ESejVQIAxkV_xiadRQx9Z4wynj8qeFj0R2I31Pfk0JiDJZr3NZMqS3Arx0U',
    status: 'online',
    price: '1.8k',
    category: 'Video Chat',
  },
];

export default function BrowseScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter logic
  const filteredHosts = MOCK_HOSTS.filter(host => {
    const matchesSearch = host.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || host.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Sticky Top Header Area */}
      <View style={styles.headerArea}>
        <BrowseHeader />
        
        <View style={styles.searchContainer}>
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        </View>

        <View style={styles.filtersContainer}>
          <CategoryFilters 
            selectedCategory={selectedCategory} 
            onSelectCategory={setSelectedCategory} 
          />
        </View>
      </View>

      {/* Grid Content */}
      <FlatList
        data={filteredHosts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item }) => (
          <HostCard host={item} style={styles.cardItem} />
        )}
      />

      {/* FAB Filter Button */}
      <Pressable style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}>
        <MaterialIcons name="tune" size={24} color={Theme.colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.surface,
  },
  headerArea: {
    backgroundColor: 'rgba(8, 14, 26, 0.95)',
    zIndex: 10,
    paddingBottom: Theme.spacing.xs,
  },
  searchContainer: {
    marginTop: -Theme.spacing.md, // Connect layout closely
    marginBottom: Theme.spacing.lg,
  },
  filtersContainer: {
    marginBottom: Theme.spacing.xs,
  },
  listContent: {
    paddingHorizontal: Theme.spacing.md,
    paddingTop: Theme.spacing.md,
    paddingBottom: 120, // Extra space for Bottom Navigation and FAB
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.md,
  },
  cardItem: {
    width: '48%', // Allow slightly less than 50% for standard flex wrap with gap
  },
  fab: {
    position: 'absolute',
    bottom: 120, // Sit above the floating tab bar
    right: 24,
    width: 56,
    height: 56,
    backgroundColor: Theme.colors.surfaceContainerHighest,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 25,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(66, 72, 85, 0.2)', // outlineVariant 20%
    zIndex: 40,
  },
  fabPressed: {
    transform: [{ scale: 0.95 }],
    opacity: 0.9,
  },
});
