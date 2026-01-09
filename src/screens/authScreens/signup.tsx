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
import { register } from 'httpApi/apiRequest'
import ModalView from 'components/modal/modal'
import SecondryBtn from 'components/button/secondryBtn'
import Config from 'config'



let signUpSchema = object({
  firstName: string().required().label("First Name"),
  lastName: string().required().label("Last Name"),
  companyName: string().required().label("Company Name"),
  businessName: string().required().label("Business Name"),
  website: string().label("Website"),
  businessEstablishedYear: number().required().label("Business Established Year"),
  annualRevenue: number().required().label("Annual Revenue"),
  businessType: string().required().label("Business Type"),
  otherBusinessType: string().when("businessType", {
    is: "Other",
    then: () => string().required().label("Specify Other"),
    otherwise: () => string().label("Specify Other"),
  }),
  emailAddress: string()
  .required('Username/Email is required')
    .email('Please enter a valid email address') // Basic email validation
    .test(
      'is-valid-domain',
      'Please enter a valid email domain',
      (value) =>
        value ? /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i.test(value) : false
    ) // Stricter domain validation
    .label('Email Address'),
  password: string().required().min(6).label("Password"),
  offer: boolean()
    .oneOf([true])
    .required()
    .label("Offer")
  // boolean().required().label("Offer"),
});


const Signup = () => {
  const navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(true);
  const [isModal, setIsModal] = useState(false);

  return (
    <AuthLayout>

      <Formik
        initialValues={{
          firstName: "",
          lastName: "",
          companyName: "",
          businessName: "",
          website: "",
          businessEstablishedYear: "",
          annualRevenue: "",
          businessType: "",
          otherBusinessType: "",
          emailAddress: "",
          password: "",
          offer: "",
        }}
        onSubmit={async (values) => {
          // console.log("v", values)
          try {
            const { data } = await register(
              {
                billing_first_name: values.firstName,
                "billing_last_name": values.lastName,
                "business_company_name": values.businessName,
                "business_address": "",
                "business_year": values.businessEstablishedYear,
                "business_annual_revenue": values.annualRevenue,
                "business_type": values.businessType ? values.businessType : values.otherBusinessType,
                "subscribe_checkbox": values.offer ? "1" : "0",
                "email": values.emailAddress,
                "password": values.password
              }
            )
            if (data?.success) {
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
          console.log("val", values)
          console.log("err", errors)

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
                  label='Company Name'
                  isRequired
                  handleChange={handleChange("companyName")}
                  handleBlur={handleBlur("companyName")}
                  value={values.companyName}
                  error={touched.companyName && errors.companyName}
                />

                <InputField
                  label='Business Name'
                  isRequired
                  handleChange={handleChange("businessName")}
                  handleBlur={handleBlur("businessName")}
                  value={values.businessName}
                  error={touched.businessName && errors.businessName}
                />

                <InputField
                  label='Website (Optional)'
                  handleChange={handleChange("website")}
                  handleBlur={handleBlur("website")}
                  value={values.website}
                  error={touched.website && errors.website}
                />

                <InputDropdown
                  isRequired
                  handleChange={handleChange("businessEstablishedYear")}
                  value={values.businessEstablishedYear}
                  error={touched.businessEstablishedYear && errors.businessEstablishedYear}
                  label='Select Business Established Year' options={Array(50).fill(1).map((v, i) => ({ label: String(1975 + i), value: String(1975 + 1) }))
                  } />

                <InputField
                  label='Annual Revenue'
                  isRequired
                  keyboardType={Platform.OS === 'ios' ? "number-pad" : "numeric"}
                  handleChange={handleChange("annualRevenue")}
                  handleBlur={handleBlur("annualRevenue")}
                  value={values.annualRevenue}
                  error={touched.annualRevenue && errors.annualRevenue}
                />

                <InputDropdown
                  isRequired
                  handleChange={handleChange("businessType")}
                  value={values.businessType}
                  error={touched.businessType && errors.businessType}
                  label='Select Business Type' options={[
                    { label: "Contractor", value: "Contractor" },
                    { label: "Dealer Showroom", value: "Dealer Showroom" },
                    { label: "Distributor", value: "Distributor" },
                    { label: "Builder", value: "Builder" },
                    { label: "Other", value: "Other" },
                  ]} />

                {
                  values.businessType == "Other"
                    ? <InputField
                      isRequired
                      label='Specify if others'
                      handleChange={handleChange("otherBusinessType")}
                      handleBlur={handleBlur("otherBusinessType")}
                      value={values.otherBusinessType}
                      error={touched.otherBusinessType && errors.otherBusinessType}
                    />
                    : ""
                }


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
          An email has been sent to the HomeCo team. Our team members will review the information submitted. You will receive an email with further instructions. This review process will take approximately 24 to 48 hours. Thanks for your patience!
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

export default Signup

const styles = StyleSheet.create({})