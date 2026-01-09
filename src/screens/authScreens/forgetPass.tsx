import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AuthLayout from 'components/layout/authLayout'
import InputField from 'components/input/inputField'
import InputCheckBox from 'components/input/inputChackBox'
import PrimaryBtn from 'components/button/primaryBtn'
import Typography from 'components/typography/typography'
import { useNavigation } from '@react-navigation/native'
import Box from 'components/box/box'
import { Formik } from 'formik'
import { object, string } from 'yup'
import Colors from 'constants/colors'
import { resetPassword } from 'httpApi/apiRequest'
import IconImage from 'components/iconImage/iconImage'
import Toast from 'react-native-simple-toast';


let forgotPasswordSchema = object({
  email: string().required().label("Username/Email"),
});

const ForgetPass = () => {
  const navigation = useNavigation();

  return (
    <AuthLayout>

      <Formik
        initialValues={{
          email: "",
        }}
        onSubmit={async (values) => {
          // console.log("values", values)
          try {
            const { data } = await resetPassword({
              "user_login": values.email
            })
            console.log("da", data)
            if (data?.success) {
              navigation.navigate({ name: "reset-pass", params: { email: values.email } } as never)
            } else {
              if(data.message){
                Toast.show(data.message, Toast.LONG);
              }
            }


          } catch (error) {
            console.log("error", error)
          }

        }}
        validationSchema={forgotPasswordSchema}
      >

        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => {
          // console.log("val", values)
          // console.log("err", errors)
          return (
            <Box>
              <Box isRow justify='space-between' sx={{ padding: 16 }}>
                <Box>
                  <TouchableOpacity onPress={() => navigation.goBack()}>
                    <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                  </TouchableOpacity>
                </Box>
                <Typography variant='h3' align='center' color='black' font='bold' text='Reset Password' sx={{ flex: 1, marginRight: 24 }} />
              </Box>

              <View>

                <View style={{ padding: 16 }}>

                  <Typography
                    color="textSecondary"
                    variant='h4'
                    font="regular"
                    text='Lost your passsword? please enter your username or email address. you will receive a link to create a new password via email'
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
                  />

                  <PrimaryBtn isSubmitting={isSubmitting} label='Reset Password' handlePress={handleSubmit} sx={{ marginTop: 20 }} />

                </View>
              </View>
            </Box>
          )
        }}
      </Formik>
    </AuthLayout >
  )
}

export default ForgetPass

const styles = StyleSheet.create({})