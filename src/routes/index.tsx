import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useGlobalContext } from '../context/globleContaxt';
import AuthRoute from './authScreenRoute';
import AppTabRoute from './appTabRoute';
import { navigationRef } from './rootNavigation';
import { useEffect } from 'react';


const Stack = createNativeStackNavigator();

const Routers = () => {
  const { isLogged, user } = useGlobalContext();

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        screenOptions={{
          gestureEnabled: true,
          headerShown: false,
        }}
      >
        {!isLogged ? (
          <Stack.Screen
            name="Auth"
            component={AuthRoute}
          />
        ) : (
          <Stack.Screen
            name="App"
            component={AppTabRoute}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Routers;


