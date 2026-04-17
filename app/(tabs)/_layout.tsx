import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../../constants/Theme';

// Custom Tab Bar Button
function CustomTabBarButton({ children, accessibilityState, onPress, iconName, label }: any) {
  const isSelected = accessibilityState.selected;

  if (isSelected) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [styles.tabButton, pressed && styles.tabButtonPressed]}>
        <LinearGradient
          colors={['rgba(139, 92, 246, 0.2)', 'rgba(76, 29, 149, 0.2)']}
          style={styles.activeTabBackground}
        >
          <MaterialIcons name={iconName} size={24} color="#d8b4fe" /* violet-300 */ />
          <Text style={styles.activeLabel}>{label}</Text>
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.tabButton, pressed && styles.tabButtonPressed]}>
      <View style={styles.inactiveTabBackground}>
        <MaterialIcons name={iconName} size={24} color="#94a3b8" /* slate-400 */ />
        <Text style={styles.inactiveLabel}>{label}</Text>
      </View>
    </Pressable>
  );
}

// Custom Tab Bar Component incorporating blur
function CustomTabBar(props: any) {
  const { state, descriptors, navigation } = props;

  return (
    <View style={styles.tabBarWrapper}>
      <BlurView intensity={60} tint="dark" style={styles.tabBarContainer}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          // tabBarLabel / title can be non-strings (React nodes); only strings are valid inside <Text>.
          const rawLabel = options.tabBarLabel ?? options.title ?? route.name;
          const label =
            typeof rawLabel === 'string' ? rawLabel : String(route.name ?? '');

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          let iconName = 'error';
          if (route.name === 'index') iconName = 'explore';
          else if (route.name === 'home') iconName = 'home';
          else if (route.name === 'calls') iconName = 'call';
          else if (route.name === 'wallet') iconName = 'account-balance-wallet';
          else if (route.name === 'profile') iconName = 'person';

          return (
            <CustomTabBarButton
              key={route.key}
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={onPress}
              iconName={iconName}
              label={label}
            />
          );
        })}
      </BlurView>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: 'Browse',
        }}
      />
      <Tabs.Screen
        name="calls"
        options={{
          title: 'Calls',
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'Wallet',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarWrapper: {
    position: 'absolute',
    bottom: 24,
    left: '4%',
    right: '4%',
    maxWidth: 448, // max-w-md
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 40,
    elevation: 20,
    zIndex: 50,
  },
  tabBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 48,
    overflow: 'hidden',
    backgroundColor: 'rgba(15, 23, 42, 0.6)', // slate-900/60
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButtonPressed: {
    transform: [{ scale: 0.9 }],
  },
  activeTabBackground: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 999,
  },
  inactiveTabBackground: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 999,
  },
  activeLabel: {
    color: '#d8b4fe',
    fontFamily: Theme.typography.headline,
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 4,
  },
  inactiveLabel: {
    color: '#94a3b8',
    fontFamily: Theme.typography.headline,
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 4,
  },
});
