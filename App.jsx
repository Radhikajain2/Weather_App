import React, { useContext } from 'react';
import { StatusBar } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './src/screen/HomePage/Home';
import Details from './src/screen/OtherPaes/Details';
import { ThemeProvider, ThemeContext } from './src/ThemeContext';

const Stack = createNativeStackNavigator();

function ThemedStatusBar() {
  const { theme, isDark } = useContext(ThemeContext);
  return (
    <StatusBar
      backgroundColor={theme.status}
      barStyle={isDark ? 'light-content' : 'dark-content'}
    />
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ThemedStatusBar />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="home" component={Home} />
          <Stack.Screen name="Details" component={Details} />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}
