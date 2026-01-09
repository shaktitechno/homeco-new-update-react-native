import { ActivityIndicator, StyleSheet, Text, View ,Animated} from 'react-native'
import React,{useRef,useEffect} from 'react'
import BgCard from 'components/card/bgCard'
import Colors from 'constants/colors'

const Loader = () => {
    const spinValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      // Create a spinning animation
      Animated.loop(
        Animated.timing(spinValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ).start();
    }, [spinValue]);
  
    // Interpolate the spin value into a string format
    const spin = spinValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg'],
    });

    return (
        <BgCard
            sx={{
            marginTop: 24,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            padding: 0,
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
            }}
        >
        <Animated.View style={{ transform: [{ rotate: spin }] }}>
            <ActivityIndicator size="large" color={Colors.primary} />
        </Animated.View>
      </BgCard>
        )
}

export default Loader
const styles = StyleSheet.create({});