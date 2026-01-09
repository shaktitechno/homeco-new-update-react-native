/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect, useState , useRef} from 'react';
import {
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  Animated
} from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import Routers from './src/routes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StripeProvider } from '@stripe/stripe-react-native';
import RNBootSplash from "react-native-bootsplash";
import GlobalProvider from './src/context/globleContaxt';
import Config from './src/config';
import Colors from './src/constants/colors';

const publishableKey = Config.stripPublishableKey;
console.log("--publishableKey--",Config.stripPublishableKey)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // staleTime: 300000, // 5 minutes
      retry: 2,
      refetchOnWindowFocus: true,
    },
  },
})
function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  const [splash, setSplash] = useState(true);

  const fadeAnim = useRef(new Animated.Value(0)).current; // Opacity starts at 0
  const scaleAnim = useRef(new Animated.Value(0.5)).current; // Initial scale

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.bgNeutral : Colors.bgNeutral,
  };
  

  useEffect(() => {
    const init = async () => {

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1, // Fully visible
          duration: 1000, // 1.5 seconds
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1, // Full size
          duration: 1000, // 1.5 seconds
          useNativeDriver: true,
        }),
      ]).start(async () => {
        setSplash(false)
        RNBootSplash.hide(); // Hide the splash screen
      });

     
    };
    init();
}, [fadeAnim, scaleAnim]);

  return (
      <QueryClientProvider client={queryClient}>
        <GlobalProvider>
          <SafeAreaProvider>
            <StripeProvider 
             publishableKey={publishableKey}
             merchantIdentifier={Config.stripeMerchant} // required for Apple Pay
             >
              <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                backgroundColor={backgroundStyle.backgroundColor}
            />
            {splash
              ?
                <View style={styles.container}>
                <Animated.Image
                  source={require("assets/images/logo.png")} 
                  style={[
                    styles.logo,
                    {
                      opacity: fadeAnim,
                      transform: [{ scale: scaleAnim }],
                    },
                  ]}
                />
                </View>
       
              :
                <Routers />
            }
            </StripeProvider>
          </SafeAreaProvider>
        </GlobalProvider>
      </QueryClientProvider>
  )
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
  logo: {
    marginBottom: 20,
    width: 155,
    height: 130 
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF', // Replace with your splash screen background color
  },
});

export default App;
