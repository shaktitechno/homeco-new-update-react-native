import { StyleSheet, Text, View } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Signin from '../screens/authScreens/signin';
import Signup from '../screens/authScreens/signup';
import SignupOpt from '../screens/authScreens/signupOpt';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ForgetPass from 'screens/authScreens/forgetPass';
import ResetPass from 'screens/authScreens/resetPass';
import ShoppingSignup from 'screens/authScreens/shoppingTodaySignup';
import ShoppingTodaySignup from 'screens/authScreens/shoppingTodaySignup';

const Stack = createNativeStackNavigator();

const AuthRoute = () => {
  const insets = useSafeAreaInsets();

  return (
      <Stack.Navigator
      initialRouteName='signin'
        screenOptions={{
          gestureEnabled: true,
          headerShown: false,
        }}>
        <Stack.Screen name="signin" component={Signin}  />
        <Stack.Screen name="signup" component={Signup} />
        <Stack.Screen name="signupOpt" component={SignupOpt} />

        <Stack.Screen name="forget-pass" component={ForgetPass} />
        <Stack.Screen name="reset-pass" component={ResetPass} />
        <Stack.Screen name="shopping-today-signup" component={ShoppingTodaySignup} />

      </Stack.Navigator>
  );
}

export default AuthRoute
