import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/appScreens/home';
import Cart from '../screens/appScreens/cart';

const Stack = createNativeStackNavigator();

const AppRoute = () => {
  return (
    <Stack.Navigator
    screenOptions={{
      gestureEnabled: true,
      headerShown: false,
    }}>
    <Stack.Screen name="home" component={Home} />
    <Stack.Screen name="cart" component={Cart} />
 
  </Stack.Navigator>
  )
}

export default AppRoute