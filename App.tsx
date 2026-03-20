import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { View, Text } from 'react-native';

// Importar navegación y componentes
import MainNavigator from './navigation/MainNavigator';
import { Colors } from './constants/colors';
import { GlobalStyles } from './styles/global';

// Prevenir que el splash screen se oculte automáticamente
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);
  const [isSafeMode, setIsSafeMode] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Simular carga de recursos
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  // Función para activar/desactivar modo seguro
  const toggleSafeMode = () => {
    setIsSafeMode(!isSafeMode);
  };

  if (!appIsReady) {
    return (
      <View style={[GlobalStyles.container, GlobalStyles.center]}>
        <Text style={[GlobalStyles.titleMedium, { color: Colors.primaryPurple }]}>
          VIGÍA JOVEN 2.0
        </Text>
        <Text style={[GlobalStyles.bodyMedium, GlobalStyles.mt12]}>
          Cargando ecosistema de educación Web3...
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar 
          style={isSafeMode ? "light" : "dark"} 
          backgroundColor={isSafeMode ? Colors.safeBackground : Colors.primaryPurple}
        />
        
        {/* Contexto para modo seguro */}
        <SafeModeContext.Provider value={{ isSafeMode, toggleSafeMode }}>
          <MainNavigator />
        </SafeModeContext.Provider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

// Crear contexto para modo seguro
import { createContext } from 'react';

interface SafeModeContextType {
  isSafeMode: boolean;
  toggleSafeMode: () => void;
}

export const SafeModeContext = createContext<SafeModeContextType>({
  isSafeMode: false,
  toggleSafeMode: () => {},
});