import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

// Importar pantallas (las crearemos después)
import HomeScreen from '../screens/main/HomeScreen';
import EducationScreen from '../screens/education/EducationScreen';
import WalletScreen from '../screens/wallet/WalletScreen';
import AgentsScreen from '../screens/agents/AgentsScreen';
import SecurityScreen from '../screens/security/SecurityScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack para cada pestaña
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
    </Stack.Navigator>
  );
}

function EducationStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EducationMain" component={EducationScreen} />
    </Stack.Navigator>
  );
}

function WalletStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="WalletMain" component={WalletScreen} />
    </Stack.Navigator>
  );
}

function AgentsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AgentsMain" component={AgentsScreen} />
    </Stack.Navigator>
  );
}

function SecurityStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SecurityMain" component={SecurityScreen} />
    </Stack.Navigator>
  );
}

export default function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'Inicio') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Educación') {
            iconName = focused ? 'school' : 'school-outline';
          } else if (route.name === 'Billetera') {
            iconName = focused ? 'wallet' : 'wallet-outline';
          } else if (route.name === 'Agentes') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Seguridad') {
            iconName = focused ? 'shield' : 'shield-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.primaryPurple,
        tabBarInactiveTintColor: Colors.textLight,
        tabBarStyle: {
          backgroundColor: Colors.pureWhite,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerStyle: {
          backgroundColor: Colors.primaryPurple,
        },
        headerTintColor: Colors.pureWhite,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Inicio" 
        component={HomeStack}
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="Educación" 
        component={EducationStack}
        options={{ headerTitle: 'Learn-to-Earn' }}
      />
      <Tab.Screen 
        name="Billetera" 
        component={WalletStack}
        options={{ headerTitle: 'Web3 Wallet' }}
      />
      <Tab.Screen 
        name="Agentes" 
        component={AgentsStack}
        options={{ headerTitle: 'Agentes IA Especializados' }}
      />
      <Tab.Screen 
        name="Seguridad" 
        component={SecurityStack}
        options={{ headerTitle: 'Modo Seguro' }}
      />
    </Tab.Navigator>
  );
}