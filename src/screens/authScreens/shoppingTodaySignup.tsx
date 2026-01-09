import { ActivityIndicator, Linking, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import AuthLayout from 'components/layout/authLayout'
import InputField from 'components/input/inputField'
import InputCheckBox from 'components/input/inputChackBox'
import PrimaryBtn from 'components/button/primaryBtn'
import Typography from 'components/typography/typography'
import SelectDropdown from 'react-native-select-dropdown'
import IconImage from 'components/iconImage/iconImage'
import Box from 'components/box/box'
import Colors from 'constants/colors'
import Toast from 'react-native-simple-toast';
import InputDropdown from 'components/input/inputDropdown'
import { useNavigation } from '@react-navigation/native'
import { Formik } from 'formik'
import { boolean, number, object, string } from 'yup'
import { register, shippingAddress } from 'httpApi/apiRequest'
import ModalView from 'components/modal/modal'
import SecondryBtn from 'components/button/secondryBtn'
import Config from 'config'
import { State, StateValue } from 'utils/stateUtil'

var phoneRegEx = /^(\+\d{1,3}[- ]?)?\d{10}$/;

const signUpSchema = object({
  firstName: string().required().label("First Name"),
  lastName: string().required().label("Last Name"),
  phoneNumber: string().required().label("Phone Number").matches(phoneRegEx, 'Phone number is not valid'),
  streetAddress: string().required().label("Street Address"),
  city: string().required().label("City"),
  state: string().required().label("State"),
  zipCode: string().required().label("ZIP Code").min(5).max(5),
  emailAddress: string().required().label("Email Address"),
  password: string().required().min(6).label("Password"),
  shipAddressDifferent: boolean(), // optional checkbox
  shippingAaddress1: string().when('shipAddressDifferent', {
    is: true,
    then: schema => schema.required('Street Address is required'),
    otherwise: schema => schema.optional()
  }),
  shippingCity: string().when('shipAddressDifferent', {
    is: true,
    then: schema => schema.required('City is required'),
    otherwise: schema => schema.optional()
  }),
  shippingState: string().when('shipAddressDifferent', {
    is: true,
    then: schema => schema.required('State is required'),
    otherwise: schema => schema.optional()
  }),
  shippingPostCode: string().when('shipAddressDifferent', {
    is: true,
    then: schema => schema.required('ZIP Code is required'),
    otherwise: schema => schema.optional()
  }),
  offer: boolean().required().label("Offer")
});



const ShoppingTodaySignup = () => {
  const navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(true);
  const [isModal, setIsModal] = useState(false);


  return (
    <AuthLayout>

      <Formik
        initialValues={{
          firstName: "",
          lastName: "",
          phoneNumber:"",
          streetAddress:"",
          city:"",
          state:"",
          zipCode:"",
          emailAddress: "",
          password: "",
          shipAddressDifferent :"",
          shippingAaddress1:"",
          shippingCity:"",
          shippingState:"",
          shippingPostCode:"",
          offer: "",
         
        }}
        onSubmit={async (values) => {
          // console.log("v", values)
          try {
            const { data } = await register(
              {
                "billing_first_name": values.firstName,
                "billing_last_name": values.lastName,
                "billing_phone_number": values.phoneNumber,
                "billing_street_address": values.streetAddress,
                "billing_city": values.city,
                "billing_state": values.state,
                "billing_postcode":values.zipCode,
                "ship_address_different":values.shipAddressDifferent,
                "shipping_address_1" :values.shippingAaddress1,
                "shipping_city":values.shippingCity,
                "shipping_state":values.shippingState,
                "shipping_postcode":values.shippingPostCode,
                 "subscribe_checkbox": values.offer ? "1" : "0",
                "email": values.emailAddress,
                "password": values.password,
                "user_type": "homeowner",

              }
            )
            if (data?.success) {
              console.log("data::",data)
              setIsModal(!isModal)
            }
            else if (data?.code == "registration-error-email-exists") {
              Toast.show(data?.message, Toast.LONG);
            }
            else if (data?.code == "registration-error-username-exists") {
              Toast.show(data?.message, Toast.LONG);
            }
            console.log("data", data)
          } catch (error) {
            if (error?.response?.data) {
              Toast.show(error?.response?.data?.message, Toast.LONG);
            }
            console.log("error", error)
          }

        }}
        validationSchema={signUpSchema}
      >

        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => {
          // console.log("val", values)
          // console.log("err", errors)

          return (

            <View>
              <View style={{ padding: 16 }}>
                <Typography
                  color="textPrimary"
                  variant='h2'
                  font='bold'
                  text='Create your Account'
                  sx={{
                    marginBottom: 20
                  }}
                />
                <InputField
                  label='First Name'
                  isRequired
                  handleChange={handleChange("firstName")}
                  handleBlur={handleBlur("firstName")}
                  value={values.firstName}
                  error={touched.firstName && errors.firstName}
                />
                <InputField
                  label='Last Name'
                  isRequired
                  handleChange={handleChange("lastName")}
                  handleBlur={handleBlur("lastName")}
                  value={values.lastName}
                  error={touched.lastName && errors.lastName}
                />
                <InputField
                  label='Phone Number'
                  isRequired
                  handleChange={handleChange("phoneNumber")}
                  handleBlur={handleBlur("phoneNumber")}
                  value={values.phoneNumber}
                  error={touched.phoneNumber && errors.phoneNumber}
                  keyboardType='phone-pad'
                />
                 <Typography
                  color="textSecondary"
                  variant='h2'
                  font='bold'
                  text='Billing Address'
                  sx={{
                    marginBottom: 10,
                    marginTop:20
                  }}
                />

                 <InputField
                  label='Street Address'
                  isRequired
                  handleChange={handleChange("streetAddress")}
                  handleBlur={handleBlur("streetAddress")}
                  value={values.streetAddress}
                  error={touched.streetAddress && errors.streetAddress}
                />
                <InputField
                  label='City'
                  isRequired
                  handleChange={handleChange("city")}
                  handleBlur={handleBlur("city")}
                  value={values.city}
                  error={touched.city && errors.city}
                />
                  <Box isRow sx={{ gap: 12 }}>
                      <Typography
                          variant="h3"
                          color='textSecondary'
                          sx={{ marginTop: 12, }}
                          font="regular">
                          Country / Region
                          <Typography color='textPrimary'>*</Typography>
                      </Typography>
                      <Typography variant='h6' font='bold' sx={{ marginTop: 12, }}>
                          United States (US)
                      </Typography>
                  </Box>
                  <InputDropdown
                      isRequired
                      handleChange={(v) => {
                          handleChange("state")(v)
                          
                      }}
                      // value={State.find(s=> s.value == values.billing_state)?.label}
                      value={StateValue(values.state)}
                      error={touched.state && errors.state}
                      label='Select State' options={
                          State.map((data) => (
                              {
                                  label: data?.label,
                                  value: data?.value
                              }
                          ))
                } />
                <InputField
                  label='ZIP Code'
                  isRequired
                  handleChange={handleChange("zipCode")}
                  handleBlur={handleBlur("zipCode")}
                  value={values.zipCode}
                  error={touched.zipCode && errors.zipCode}
                  sx={{ flex: 1 }}
              />
              <InputCheckBox sx={{marginTop:18,marginBottom:0}}
                label=' Shipping address is different'
                handleChange={handleChange("shipAddressDifferent")}
                value={values?.shipAddressDifferent == "1"}
                
                checkboxBorderColor="#000"
                checkMarkColor="#fff"
                isRequired
              />
              {values?.shipAddressDifferent == "true" && (
              <View style={{ marginTop: 6,  }}>
                 <Typography
                  color="textSecondary"
                  variant='h2'
                  font='bold'
                  text='Shipping Address'
                  sx={{
                    marginBottom: 10,
                    marginTop:10
                  }}
                />
                <InputField
                    label='Street Address'
                    isRequired
                    handleChange={handleChange("shippingAaddress1")}
                    handleBlur={handleBlur("shippingAaddress1")}
                    value={values.shippingAaddress1}
                    error={touched.shippingAaddress1 && errors.shippingAaddress1}
                  />
                <InputField
                  label='City'
                  isRequired
                  handleChange={handleChange("shippingCity")}
                  handleBlur={handleBlur("shippingCity")}
                  value={values.shippingCity}
                  error={touched.shippingCity && errors.shippingCity}
                />
                <Box isRow sx={{ gap: 12 }}>
                  <Typography
                      variant="h3"
                      color='textSecondary'
                      sx={{ marginTop: 12, }}
                      font="regular">
                      Country / Region
                      <Typography color='textPrimary'>*</Typography>
                  </Typography>
                  <Typography variant='h6' font='bold' sx={{ marginTop: 12, }}>
                      United States (US)
                  </Typography>
                </Box>
                <InputDropdown
                  isRequired
                  handleChange={(v) => {
                      handleChange("shippingState")(v)
                      
                  }}
                  // value={State.find(s=> s.value == values.billing_state)?.label}
                  value={StateValue(values.shippingState)}
                  error={touched.shippingState && errors.shippingState}
                  label='Select State' options={
                      State.map((data) => (
                          {
                              label: data?.label,
                              value: data?.value
                          }
                      ))}
                />
                <InputField
                  label='ZIP Code'
                  isRequired
                  handleChange={handleChange("shippingPostCode")}
                  handleBlur={handleBlur("shippingPostCode")}
                  value={values.shippingPostCode}
                  error={touched.shippingPostCode && errors.shippingPostCode}
                  sx={{ flex: 1 }}
                />
              </View>
            )}
            <InputField
              label='Email Address'
              isRequired
              handleChange={handleChange("emailAddress")}
              handleBlur={handleBlur("emailAddress")}
              value={values.emailAddress}
              error={touched.emailAddress && errors.emailAddress}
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
            <Box isRow items='center' sx={{ flexWrap: "wrap", flex: 1, marginTop: 12 }}>

              {`Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our`.split(" ").map((v, i) => (
                <Typography key={i} variant='h5' font='regular' color='textSecondary' sx={{ marginTop: 1 }}> {
                  v
                }
                </Typography>
              ))}
              <Box >
                <TouchableOpacity onPress={() => Linking.openURL(Config.privacyPolicy)}>
                  <Typography variant='h5' font='regular' color='textPrimary'> Privacy Policy</Typography>
                </TouchableOpacity>
              </Box>
              <Typography variant='h6'>.</Typography>
            </Box>

            <InputCheckBox
              label='I want to subscribe for exclusive offers and sales'
              handleChange={handleChange("offer")}
              value={values?.offer == "1"}
              isRequired
            />
            {
              // touched.offer && errors.offer
              touched.offer && errors.offer
                ? <Typography font='regular' variant='h6' color='textError' sx={{ marginTop: 8 }}>This is a required field</Typography>
                : null
            }

               
            <PrimaryBtn isSubmitting={isSubmitting} label='Sign Up' handlePress={handleSubmit} sx={{ marginTop: 40 }} />
          </View>
          <Box isRow items='flex-start' justify='center' sx={{ flex: 1, minHeight: Platform.OS == "ios" ? 120 : 60, height: "auto", }}>
            <Typography
              variant='h3'
              align='center'
              color='textSecondary'
              text="Already have an account? " >
            </Typography>

            <TouchableOpacity onPress={() => navigation.navigate("signin" as never)}>
              <Typography text='Sign in' color='textPrimary' />
            </TouchableOpacity>
          </Box>
            </View>
          )
        }}
      </Formik>

      <ModalView modalVisible={isModal} setModalVisible={() => {
        setIsModal(false)
        navigation.navigate("signin" as never)
      }}>
        {/* <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 }}>
          Modification Options May Be Available
        </Typography> */}
        <Box sx={{
          justifyContent: "center",
          alignItems: "center"
        }}>

          <IconImage width={60} height={60} color='primary' src={require("assets/icons/check-icon2.png")} />
        </Box>
        <Typography variant='h5' font='regular' align='center' sx={{ marginTop: 16, lineHeight: 20 }} >
          Your account was created successfully. Your login details have been sent to your email address.

        </Typography>
        <Box isRow justify='center' sx={{ width: "100%", gap: 16, marginTop: 24, }}>
          <PrimaryBtn sx={{ width: 100 }} handlePress={() => {
            setIsModal(false)
            navigation.navigate("signin" as never)
          }}>
            <Typography align='center' variant='h5' color='textTertiary' sx={{}}>
              Ok
            </Typography>
          </PrimaryBtn>
        </Box>
      </ModalView>


    </AuthLayout>
  )
}

export default ShoppingTodaySignup

const styles = StyleSheet.create({})