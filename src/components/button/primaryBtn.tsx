import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View, ViewStyle,Animated } from 'react-native'
import  { FC, ReactNode,useEffect,useRef } from 'react'
import Colors from '../../constants/colors'
import Font from '../../constants/font'
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

interface IButtonField {
    label?: string,
    placeholder?: string,
    value?: string,
    isRequired?: boolean
    isSubmitting?: boolean
    handlePress?: () => void
    sx?: ViewStyle,
    btnSx?: ViewStyle,
    children?: ReactNode,
    loader?:boolean

}

const PrimaryBtn: FC<IButtonField> = ({ handlePress, label, children, isSubmitting,loader=false, selectedBtn, isSelected, sx = {} }) => {
  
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
            <TouchableOpacity style={[styles.btn, sx]} onPress={handlePress} >
            {label && !isSubmitting ? (
                <Text style={styles.buttonText}>{label}</Text>
            ) : isSubmitting && loader || isSubmitting ? (
                    
               <ActivityIndicator  color={Colors.white}/>
                    
            
            ): null
            }
                {children ?? null}
            </TouchableOpacity>
    )
}

export default PrimaryBtn

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        justifyContent: 'center',
        // marginHorizontal: 16,
        // backgroundColor: Colors.primary
    },
    btn: {
        backgroundColor: Colors.primary,
        padding: 10,
        gap: 10,
        borderRadius: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 2,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        fontFamily: Font.bold
    },
    horizontal: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 10,
    },
    safeContainer: {
        flex: 1,
        justifyContent: 'center',
    },
})