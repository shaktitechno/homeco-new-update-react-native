import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import Typography from 'components/typography/typography'
import LineSepreter from 'components/sepreter/lineSepreter'
import InputField from 'components/input/inputField'
import PrimaryBtn from 'components/button/primaryBtn'
import InputCheckBox from 'components/input/inputChackBox'
import CheckBox from '@react-native-community/checkbox'
import { useNavigation } from '@react-navigation/native'
import { object, string } from 'yup'
import { Formik } from 'formik'
import { accountDetail } from 'httpApi/apiRequest'
import { useGlobalContext } from 'context/globleContaxt'
import Toast from 'react-native-simple-toast';



let accountDetailSchema = object({
    firstName: string().required().label("First Name"),
    lastName: string().required().label("Last Name"),
    displayName: string().required().label("Display Name"),
    emailAddress: string().required().label("Email Address"),

    // currentPassword: string().required().label("Current Password"),
    // newPassword: string().required().label("New Password"),
    // confirmNewPassword: string().required().label("Confirm New Password"),
});

const AccountDetails = () => {
    // const [showPassword, setShowPassword] = useState(true);
    // const [showPasswordNew, setShowPasswordNew] = useState(true);
    // const [showPasswordConf, setShowPasswordConf] = useState(true);
    const { user } = useGlobalContext()
    const navigation = useNavigation()
 

    return (
      
        <KeyboardAvoidingView
        style={{flex:1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Use 'padding' for iOS and 'height' for Android
        >
            <BgCard sx={{
                marginTop: 24,
                borderBottomRightRadius: 0,
                borderBottomLeftRadius: 0,
                
            }}>
                <ScrollView>
                    <Formik
                        initialValues={{
                            firstName: user?.firstName ?? "",
                            lastName: user?.lastName ?? "",
                            displayName: user?.displayName ?? "",
                            emailAddress: user?.email ?? "",
                            // currentPassword: "",
                            // newPassword: "",
                            // confirmNewPassword: ""
                        }}
                        onSubmit={async (values) => {
                            try {
                                const { data } = await accountDetail(
                                    {
                                        "first_name": values.firstName,
                                        "last_name": values.lastName,
                                        "display_name": values.displayName,
                                        "email": values.emailAddress,
                                        // "password_current": values.currentPassword,
                                        // "password_1": values.newPassword,
                                        // "password_2": values.confirmNewPassword
                                    }
                                )
                                // if (data?.success) {
                                //     navigation.navigate("signin" as never)
                                // }
                            
                                if (typeof data?.message == "string") {
                                    Toast.show(data?.message, Toast?.LONG);
                                } else {
                                    Toast.show(Object.values(data?.message).toString(), Toast?.LONG);
                                }
                            } catch (error) {
                                console.log("error", error)
                            }

                        }}
                        validationSchema={accountDetailSchema}
                        enableReinitialize
                    >

                        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => {
                        
                            return (
                                <Box>
                                    <Box isRow justify='space-between' >
                                        <Box>
                                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                                <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                                            </TouchableOpacity>
                                        </Box>
                                        <Typography variant='h3' align='center' color='black' font='bold' text='Account Detail' sx={{ flex: 1, marginRight: 24 }} />
                                    </Box>
                                    <LineSepreter height={1} sx={{ marginTop: 16 }} />

                                    <InputField
                                        label='First Name'
                                        textVariant='h4'
                                        isRequired
                                        handleChange={handleChange("firstName")}
                                        handleBlur={handleBlur("firstName")}
                                        value={values.firstName}
                                        error={touched.firstName && errors.firstName}

                                    />

                                    <InputField
                                        label='Last Name'
                                        textVariant='h4'
                                        isRequired
                                        handleChange={handleChange("lastName")}
                                        handleBlur={handleBlur("lastName")}
                                        value={values.lastName}
                                        error={touched.lastName && errors.lastName}
                                    />

                                    <InputField
                                        label='Display Name'
                                        textVariant='h4'
                                        isRequired
                                        handleChange={handleChange("displayName")}
                                        handleBlur={handleBlur("displayName")}
                                        value={values.displayName}
                                        error={touched.displayName && errors.displayName}
                                        helpText='This will be how your name will be displayed in the account section and in reviews'
                                    />

                                    <InputField
                                        label='Email Address'
                                        textVariant='h4'
                                        isRequired
                                        handleChange={handleChange("emailAddress")}
                                        handleBlur={handleBlur("emailAddress")}
                                        value={values.emailAddress}
                                        error={touched.emailAddress && errors.emailAddress}
                                        // placeholder='sanjeevk@gmail.com'
                                        keyboardType={"email-address"}
                                    />

                                    {/* <Typography font='bold' sx={{ marginTop: 16 }}>Password Change</Typography>

                                    <InputField
                                        label='Current Password (leave blank to leave unchanged)'
                                        textVariant='h4'
                                        handleChange={handleChange("currentPassword")}
                                        handleBlur={handleBlur("currentPassword")}
                                        value={values.currentPassword}
                                        error={touched.currentPassword && errors.currentPassword}
                                        secureTextEntry={showPassword}
                                        rightChild={
                                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                                <IconImage width={28} height={28} src={showPassword ? require("assets/icons/eye-off.png") : require("assets/icons/eye.png")} color='neutral' />
                                            </TouchableOpacity>
                                        }
                                    />
                                    <InputField
                                        label='New Password (leave blank to leave unchanged)'
                                        textVariant='h4'
                                        handleChange={handleChange("newPassword")}
                                        handleBlur={handleBlur("newPassword")}
                                        value={values.newPassword}
                                        error={touched.newPassword && errors.newPassword}
                                        secureTextEntry={showPasswordNew}
                                        rightChild={
                                            <TouchableOpacity onPress={() => setShowPasswordNew(!showPasswordNew)}>
                                                <IconImage width={28} height={28} src={showPasswordNew ? require("assets/icons/eye-off.png") : require("assets/icons/eye.png")} color='neutral' />
                                            </TouchableOpacity>
                                        }
                                    />
                                    <InputField
                                        textVariant='h4'
                                        label='Confirm New Password'
                                        handleChange={handleChange("confirmNewPassword")}
                                        handleBlur={handleBlur("confirmNewPassword")}
                                        value={values.confirmNewPassword}
                                        error={touched.confirmNewPassword && errors.confirmNewPassword}
                                        secureTextEntry={showPasswordConf}
                                        rightChild={
                                            <TouchableOpacity onPress={() => setShowPasswordConf(!showPasswordConf)}>
                                                <IconImage width={28} height={28} src={showPasswordConf ? require("assets/icons/eye-off.png") : require("assets/icons/eye.png")} color='neutral' />
                                            </TouchableOpacity>
                                        }
                                    /> */}
                                    <PrimaryBtn isSubmitting={isSubmitting} handlePress={handleSubmit} label='Save Changes' sx={{ marginVertical: 44 }} />
                                </Box>
                            )
                        }}

                    </Formik>
                </ScrollView>
            </BgCard>
         </KeyboardAvoidingView>
       
    )
}

export default AccountDetails

const styles = StyleSheet.create({})