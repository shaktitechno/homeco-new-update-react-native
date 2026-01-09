import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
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
import InputDropdown from 'components/input/inputDropdown'
import { object, string } from 'yup'
import { Formik } from 'formik'
import { address, shippingAddress } from 'httpApi/apiRequest'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import Loader from 'sections/loader'
import Toast from 'react-native-simple-toast';
import { State, StateValue } from 'utils/stateUtil'


let shippingAddressSchema = object({
    shipping_first_name: string().required().label("First Name"),
    shipping_last_name: string().required().label("Last Name"),
    shipping_address_1: string().required().label("Street Address"),
    shipping_state: string().required().label("State"),
    shipping_city: string().required().label("City"),
    shipping_postcode: string().required().label("ZIP Code").min(5).max(5),
    shipping_company: string().label("Company Name"),
});

const ShippingAddress = () => {
    const navigation = useNavigation()
    const queryClient = useQueryClient()

    const state = [
        "Alabama",
        "Alaska",
        "Arizona",
        "Arkansas",
        "California",
        "Colorado",
        "Connecticut",
        "Delaware",
        "Florida",
        "Georgia",
        "Hawaii",
        "Idaho",
        "Illinois",
        "Indiana",
        "Iowa",
        "Kansas",
        "Kentucky",
        "Louisiana",
        "Maine",
        "Maryland",
        "Massachusetts",
        "Michigan",
        "Minnesota",
        "Mississippi",
        "Missouri",
        "Montana",
        "Nebraska",
        "Nevada",
        "New Hampshire",
    ]

    const { data, isLoading } = useQuery({
        queryKey: ["address",],
        queryFn: async () => (await address())?.data,
    })

    console.log("address", data)

    const addressData = data?.data?.billing_shipping?.shipping
    // console.log("shippingAddressData", addressData)

    if (isLoading) {
        return (<Loader />)
    }

    return (

        <KeyboardAvoidingView
        style={{flex:1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Use 'padding' for iOS and 'height' for Android
        >
            <ScrollView>

                <Formik
                    initialValues={{
                        shipping_first_name: addressData?.first_name ?? "",
                        shipping_last_name: addressData?.last_name ?? "",
                        shipping_address_1: addressData?.address_1 ?? "",
                        shipping_country: addressData?.country ?? "",
                        shipping_state: addressData?.state ?? "",
                        shipping_city: addressData?.city ?? "",
                        shipping_postcode: addressData?.postcode ?? "",
                        shipping_company: addressData?.company ?? "",
                    }}
                    onSubmit={async (values, { setSubmitting }) => {
                        try {
                            const { data } = await shippingAddress({
                                shipping_first_name: values.shipping_first_name,
                                shipping_last_name: values.shipping_last_name,
                                shipping_address_1: values.shipping_address_1,
                                shipping_country: "US",
                                shipping_state: values.shipping_state,
                                shipping_city: values.shipping_city,
                                shipping_postcode: values.shipping_postcode,
                                shipping_company: values?.shipping_company || "",
                            })
                            queryClient.invalidateQueries({ queryKey: ['address'] })
                            if(!data.success){
                                if(typeof data?.message == "string"){
                                    return  Toast.show(data?.message, Toast.LONG);
                                }else{

                                    return  Toast.show(Object.values(data?.message).toString(), Toast.LONG);
                                }
                            }
                            setSubmitting(false)
                            navigation.goBack()
                            console.log("shippingAddress", data)

                        } catch (error) {
                            console.log("error", error)
                        }

                    }}
                    validationSchema={shippingAddressSchema}
                    enableReinitialize
                >

                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting, dirty }) => {
                        console.log("val", values)
                        console.log("err", errors)
                        return (
                            <Box>
                                <BgCard sx={{
                                    marginTop: 24,
                                    marginBottom: 30,
                                }}>

                                    <Box isRow justify='space-between'>
                                        <Box>
                                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                                <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                                            </TouchableOpacity>
                                        </Box>
                                        <Typography variant='h3' align='center' color='black' text='Shipping Addresses' sx={{ flex: 1, marginRight: 24 }} />

                                    </Box>

                                    <LineSepreter height={1} sx={{ marginTop: 16 }} />



                                    <InputField
                                        label='First Name'
                                        isRequired
                                        handleChange={handleChange("shipping_first_name")}
                                        handleBlur={handleBlur("shipping_first_name")}
                                        value={values.shipping_first_name}
                                        error={touched.shipping_first_name && errors.shipping_first_name}
                                    />

                                    <InputField
                                        label='Last Name'
                                        isRequired
                                        handleChange={handleChange("shipping_last_name")}
                                        handleBlur={handleBlur("shipping_last_name")}
                                        value={values.shipping_last_name}
                                        error={touched.shipping_last_name && errors.shipping_last_name}
                                    />

                                    {/* <InputField
                                        label='Email Address'
                                        isRequired
                                        keyboardType={"email-address"}
                                    /> */}

                                    <InputField
                                        label='Company Name (Optional)'
                                        handleChange={handleChange("shipping_company")}
                                        handleBlur={handleBlur("shipping_company")}
                                        value={values.shipping_company}
                                        error={touched.shipping_company && errors.shipping_company}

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

                                    <InputField
                                        label='Street Address'
                                        isRequired
                                        handleChange={handleChange("shipping_address_1")}
                                        handleBlur={handleBlur("shipping_address_1")}
                                        value={values.shipping_address_1}
                                        error={touched.shipping_address_1 && errors.shipping_address_1}
                                    />


                                    <InputDropdown
                                        isRequired
                                        handleChange={handleChange("shipping_state")}
                                        value={StateValue(values.shipping_state)}
                                        error={touched.shipping_state && errors.shipping_state}
                                        label='Select State' options={
                                            State?.map((data) => (
                                                {
                                                    label: data.label,
                                                    value: data.value
                                                }
                                            ))
                                        } />

                                    <Box isRow justify='space-between' sx={{ gap: 16 }}>
                                        <InputField
                                            label='City'
                                            isRequired
                                            handleChange={handleChange("shipping_city")}
                                            handleBlur={handleBlur("shipping_city")}
                                            value={values.shipping_city}
                                            error={touched.shipping_city && errors.shipping_city}
                                            sx={{ flex: 1 }}
                                        />

                                        <InputField
                                            label='ZIP Code'
                                            isRequired
                                            handleChange={handleChange("shipping_postcode")}
                                            handleBlur={handleBlur("shipping_postcode")}
                                            value={values.shipping_postcode}
                                            error={touched.shipping_postcode && errors.shipping_postcode}
                                            sx={{ flex: 1 }}
                                        />
                                    </Box>

                                </BgCard>
                                <PrimaryBtn isSubmitting={isSubmitting} label='Save Address' handlePress={() => handleSubmit()} sx={{ margin: 16 ,height:45,justifyContent:"center"}} />
                            </Box>
                        )
                    }}
                </Formik>
            </ScrollView>
        </KeyboardAvoidingView>
      
    )
}

export default ShippingAddress

const styles = StyleSheet.create({})