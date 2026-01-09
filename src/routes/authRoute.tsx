import { StyleSheet, Text, View } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Signin from '../screens/authScreens/signin';
import Signup from '../screens/authScreens/signup';
import SignupOpt from '../screens/authScreens/signupOpt';

const Stack = createNativeStackNavigator();

const AuthRoute = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: true,
        headerShown: false,
      }}>
      <Stack.Screen name="signin" component={Signin} />
      <Stack.Screen name="signup" component={Signup} />
      <Stack.Screen name="signupOpt" component={SignupOpt} />
    </Stack.Navigator>
  );
}

export default AuthRoute

const styles = StyleSheet.create({})