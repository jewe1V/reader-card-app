// app/root-layout.tsx
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "#4A4A4A",
          borderTopWidth: 1,
          borderTopColor: "#636363",
          height: 64,
        },
        tabBarActiveTintColor: "#AAC0A7",
        tabBarInactiveTintColor: "#888888",
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "400",
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: "Главная",
          tabBarIcon: ({ focused, color }) => (
            <Ionicons 
              name={focused ? "home" : "home-outline"} 
              size={24}
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="(screens)/CatalogScreen"
        options={{
          tabBarLabel: "Каталог",
          tabBarIcon: ({ focused, color }) => (
            <Ionicons 
              name={focused ? "search" : "search-outline"} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="(screens)/EventsScreen"
        options={{
          tabBarLabel: "События",
          tabBarIcon: ({ focused, color }) => (
            <Ionicons 
              name={focused ? "calendar" : "calendar-outline"} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="(screens)/CartScreen"
        options={{
          tabBarLabel: "Бронирование",
          tabBarIcon: ({ focused, color }) => (
            <Ionicons 
              name={focused ? "cart" : "cart-outline"} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="(screens)/ProfileScreen"
        options={{
          tabBarLabel: "Профиль",
          tabBarIcon: ({ focused, color }) => (
            <Ionicons 
              name={focused ? "person" : "person-outline"} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="root-layout"
        options={{
                    href: null,
                }}
      />
      <Tabs.Screen
        name="(screens)/BookDetailsScreen"
        options={{
                    href: null,
                }}
      />
      <Tabs.Screen
        name="(screens)/homeScreen"
        options={{
                    href: null,
                }}
      />
            <Tabs.Screen
        name="(screens)/EventDetailScreen"
        options={{
                    href: null,
                }}
      />
    </Tabs>
  );
}