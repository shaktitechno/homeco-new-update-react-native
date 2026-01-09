import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View,Animated } from 'react-native'
import React, { useEffect, useState ,useRef} from 'react'
import AuthLayout from 'components/layout/authLayout'
import InputField from 'components/input/inputField'
import InputCheckBox from 'components/input/inputChackBox'
import PrimaryBtn from 'components/button/primaryBtn'
import Typography from 'components/typography/typography'
import IconImage from 'components/iconImage/iconImage'
import Box from 'components/box/box'
import { Formik } from 'formik';
import { object, string, number, date, InferType } from 'yup';
import { useGlobalContext } from 'context/globleContaxt'
import { useNavigation } from '@react-navigation/native'
import Colors from 'constants/colors'
import AsyncStorage from '@react-native-async-storage/async-storage'


let signInSchema = object({
  email: string().required().label("Username/Email"),
  password: string().required().label("Password"),
});

const Signin = () => {
  const [showPassword, setShowPassword] = useState(true);
  const [initialEmail, setInitialEmail] = useState("");
  const [initialPassword, setInitialPassword] = useState("");
  const { handleLogin, isLogged, isLoading } = useGlobalContext()
  const { height } = useWindowDimensions()
  const navigation = useNavigation();


  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {

      const email = await AsyncStorage.getItem('email');
      const password = await AsyncStorage.getItem('password');

      email && setInitialEmail(email)
      password && setInitialPassword(password)

    })
    return unsubscribe
  }, [])

  return (
    <AuthLayout>
      <Formik
        initialValues={{ email: initialEmail ?? '', password: initialPassword ?? "", remenberMe: initialEmail ? "1" : "" }}
        onSubmit={async values => {
          try {
            // console.log("values", values)
            if (values?.remenberMe) {
              // console.log("reme", values?.remenberMe)
              await AsyncStorage.setItem('email', values?.email);
              await AsyncStorage.setItem('password', values?.password);
            }
            handleLogin(values)
          } catch (err) {
            console.log("error", err)
          }

        }}
        validationSchema={signInSchema}
        enableReinitialize
      >


        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, }) => (
          <View style={{ padding: 16, flex: 1 }}>
            <Typography
              color="textPrimary"
              variant='h2'
              font='bold'
              text='Login to your Account'
              sx={{
                marginBottom: 20
              }}
            />
            <InputField
              label='Username or Email Address'
              isRequired
              handleChange={handleChange("email")}
              handleBlur={handleBlur("email")}
              value={values.email}
              error={touched.email && errors.email}
              keyboardType={"email-address"}
            />
            <InputField
              label='Password'
              isRequired
              handleChange={handleChange("password")}
              handleBlur={handleBlur("password")}
              value={values.password}
              error={touched.password && errors.password}
              secureTextEntry={showPassword}
              rightChild={
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <IconImage width={24} height={24} src={
                    showPassword
                      ? require("assets/icons/eye-off.png")
                      : require("assets/icons/eye.png")
                  } color='neutral' />

                </TouchableOpacity>
              }
            />
            {/* <InputCheckBox
              label='Remember me'
              handleChange={handleChange("remenberMe")}
              value={values?.remenberMe == "1"}
            /> */}
           <PrimaryBtn isSubmitting={isLoading} label='Login' handlePress={handleSubmit} sx={{ marginTop: 28 }} loader={true} />                     
            <TouchableOpacity onPress={() => navigation.navigate("forget-pass" as never)}>
              <Typography variant='h3' align='center' text='Lost your Password?' color='textSecondary' sx={{
                marginTop: 20,
              }} />
            </TouchableOpacity>
          </View>
        )}
      </Formik>


      <Box isRow items='flex-end' justify='center' sx={{ flex: 1, minHeight: 196, maxHeight: 220, height: "auto", }}>
        <Typography
          variant='h3'
          align='center'
          color='textSecondary'
          text="Don’t have an account?"
        > </Typography>
        <TouchableOpacity onPress={() => navigation.navigate("signupOpt" as never)}>
          <Typography text='Register' color='textPrimary' />
        </TouchableOpacity>
      </Box>
    </AuthLayout >

  )
}

export default Signin

const styles = StyleSheet.create({})