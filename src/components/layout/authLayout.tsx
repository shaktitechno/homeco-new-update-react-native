import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native'
import { FC, ReactNode } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from 'constants/colors';

// import authLogo from "../../assests/images/authLogo.png"

const AuthLayout: FC<{ children: ReactNode }> = ({ children }) => {
    const insets = useSafeAreaInsets();

    return (
      <KeyboardAvoidingView
      style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Use 'padding' for iOS and 'height' for Android
      >
         <ScrollView
            style={{
               
                height: "auto",
                flex: 1
            }}
        >
            <View  style={styles.imageWrap}>
                <Image style={styles.image} source={require("../../assets/icons/sample.png")} />
            </View>
            {children}
        </ScrollView>
      </KeyboardAvoidingView>
       
    )
}

export default AuthLayout

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:"#fff"
  },
  imageWrap: {
    display: "flex",
    justifyContent: 'center',
    alignItems: 'center',
    // width: 200,
    // resizeMode: 'cover', // or 'contain', 'stretch', etc.
  },
  image: {
    margin: 70,
    height: 35,
    width: 180
  //  resizeMode: 'cover', // or 'contain', 'stretch', etc.
  },
});