// navigation/AppNavigator.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

// Screens
import HomeScreen from '../screens/HomeScreen';
import SummerScreen from '../screens/SummerScreen';
import WinterScreen from '../screens/WinterScreen';
import SummerPret from '../screens/SummerPret';
import WinterPret from '../screens/WinterPret';
import UnstichedSummer from '../screens/UnstichedSummer';
import UnstichedWinter from '../screens/UnstichedWinter';
import PerfumesScreen from '../screens/PerfumesScreen';
import MenPerfume from '../screens/MenPerfume';
import WomenPerfume from '../screens/WomenPerfume';
import SaleScreen from '../screens/SaleScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ------------------ SUMMER STACK ------------------
function SummerStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="SummerScreen" component={SummerScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SummerPret" component={SummerPret} options={{ title: 'Pret Collection' }} />
      <Stack.Screen name="UnstichedSummer" component={UnstichedSummer} options={{ title: 'Unstitched Collection' }} />
    </Stack.Navigator>
  );
}

// ------------------ WINTER STACK ------------------
function WinterStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="WinterScreen" component={WinterScreen} options={{ headerShown: false }} />
      <Stack.Screen name="WinterPret" component={WinterPret} options={{ title: 'Pret Collection' }} />
      <Stack.Screen name="UnstichedWinter" component={UnstichedWinter} options={{ title: 'Unstitched Collection' }} />
    </Stack.Navigator>
  );
}

// ------------------ PERFUMES STACK ------------------
function PerfumeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Perfumes" component={PerfumesScreen} options={{ headerShown: false }} />
      <Stack.Screen name="MenPerfume" component={MenPerfume} options={{ title: 'Men Perfumes' }} />
      <Stack.Screen name="WomenPerfume" component={WomenPerfume} options={{ title: 'Women Perfumes' }} />
    </Stack.Navigator>
  );
}

// ------------------ BOTTOM TAB NAVIGATOR ------------------
export default function AppNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#555',
        tabBarStyle: {
          backgroundColor: '#fce4ec', // light pink background
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          height: 70,
          paddingBottom: 10,
          paddingTop: 5,
          shadowColor: '#aaa',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.15,
          shadowRadius: 6,
          elevation: 6,
        },
        tabBarIcon: ({ color, focused }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Summer') iconName = 'sunny';
          else if (route.name === 'Winter') iconName = 'snow';
          else if (route.name === 'Perfumes') iconName = 'flask';
          else if (route.name === 'Sale') iconName = 'pricetags';

          return (
            <Ionicons
              name={iconName}
              size={26}
              color={color}
              style={{
                backgroundColor: focused ? '#f06292' : 'transparent', // subtle active highlight
                borderRadius: 16,
                padding: 6,
              }}
            />
          );
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: '600',
          marginBottom: 4,
          color: '#555',
        },
        tabBarActiveBackgroundColor: '#f48fb1', // light pink highlight
        tabBarInactiveBackgroundColor: 'transparent',
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Summer" component={SummerStack} />
      <Tab.Screen name="Winter" component={WinterStack} />
      <Tab.Screen name="Perfumes" component={PerfumeStack} />
      <Tab.Screen name="Sale" component={SaleScreen} />
    </Tab.Navigator>
  );
}
