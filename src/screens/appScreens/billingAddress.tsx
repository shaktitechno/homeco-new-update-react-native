import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import Typography from 'components/typography/typography'
import LineSepreter from 'components/sepreter/lineSepreter'
import InputField from 'components/input/inputField'
import PrimaryBtn from 'components/button/primaryBtn'
import CartSummary from 'sections/cartSummary'
import CollapsibleView from 'components/collapseView/collapsView'
import CouponCard from 'sections/couponCard'
import { useNavigation, useRoute } from '@react-navigation/native'
import InputDropdown from 'components/input/inputDropdown'
import { number, object, string } from 'yup'
import { Formik } from 'formik'
import { address, billingAddress, getCart, updateState } from 'httpApi/apiRequest'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import Loader from 'sections/loader'
import Toast from 'react-native-simple-toast';
import { State, StateValue } from 'utils/stateUtil'

var phoneRegEx = /^(\+\d{1,3}[- ]?)?\d{10}$/;

let billingAddressSchema = object({
    billing_first_name: string().required().label("First Name"),
    billing_last_name: string().required().label("Last Name"),
    billing_email: string().required().label("Email Address"),
    billing_phone: string().required().label("Phone Number").matches(phoneRegEx, 'Phone number is not valid'),
    billing_address_1: string().required().label("Street Address"),
    billing_state: string().required().label("State"),
    billing_city: string().required().label("City"),
    billing_postcode: string().required().label("ZIP Code").min(5).max(5),
    billing_company: string().label("Company Name"),
});


const BillingAddress = () => {
    const navigation = useNavigation()
    const queryClient = useQueryClient()
    const route = useRoute()
    const [isDurty, setIsDurty] = useState()

    // const state = [
    //     { value: 'AK', label: 'Alaska' },
    //     { value: 'TX', label: 'Texas' },
    //     { value: 'AL', label: 'Alabama' },
    //     { value: 'AR', label: 'Arkansas' },
    //     { value: 'AZ', label: 'Arizona' },
    //     { value: 'CA', label: 'California' },
    //     { value: 'CO', label: 'Colorado' },
    //     { value: 'CT', label: 'Connecticut' },
    //     { value: 'DC', label: 'DistrictofColumbia' },
    //     { value: 'DE', label: 'Delaware' },
    //     { value: 'FL', label: 'Florida' },
    //     { value: 'GA', label: 'Georgia' },
    //     { value: 'HI', label: 'Hawaii' },
    //     { value: 'IA', label: 'Iowa' },
    //     { value: 'ID', label: 'Idaho' },
    //     { value: 'IL', label: 'Illinois' },
    //     { value: 'IN', label: 'Indiana' },
    //     { value: 'KS', label: 'Kansas' },
    //     { value: 'KY', label: 'Kentucky' },
    //     { value: 'LA', label: 'Louisiana' },
    //     { value: 'MA', label: 'Massachusetts' },
    //     { value: 'MD', label: 'Maryland' },
    //     { value: 'ME', label: 'Maine' },
    //     { value: 'MI', label: 'Michigan' },
    //     { value: 'MN', label: 'Minnesota' },
    //     { value: 'MO', label: 'Missouri' },
    //     { value: 'MS', label: 'Mississippi' },
    //     { value: 'MT', label: 'Montana' },
    //     { value: 'NC', label: 'NorthCarolina' },
    //     { value: 'ND', label: 'NorthDakota' },
    //     { value: 'NE', label: 'Nebraska' },
    //     { value: 'NH', label: 'NewHampshire' },
    //     { value: 'NJ', label: 'NewJersey' },
    //     { value: 'NM', label: 'NewMexico' },
    //     { value: 'NV', label: 'Nevada' },
    //     { value: 'NY', label: 'NewYork' },
    //     { value: 'OH', label: 'Ohio' },
    //     { value: 'OK', label: 'Oklahoma' },
    //     { value: 'OR', label: 'Oregon' },
    //     { value: 'PA', label: 'Pennsylvania' },
    //     { value: 'RI', label: 'RhodeIsland' },
    //     { value: 'SC', label: 'SouthCarolina' },
    //     { value: 'SD', label: 'SouthDakota' },
    //     { value: 'TN', label: 'Tennessee' },
    //     { value: 'TX', label: 'Texas' },
    //     { value: 'UT', label: 'Utah' },
    //     { value: 'VA', label: 'Virginia' },
    //     { value: 'VT', label: 'Vermont' },
    //     { value: 'WA', label: 'Washington' },
    //     { value: 'WI', label: 'Wisconsin' },
    //     { value: 'WV', label: 'WestVirginia' },
    //     { value: 'WY', label: 'Wyoming' }
    // ]

    const { data, isLoading } = useQuery({
        queryKey: ["address",],
        queryFn: async () => (await address())?.data,
    })

    const { data: cartData, refetch, isFetching } = useQuery({
        queryKey: ["myCart"],
        queryFn: () => getCart().then(d => d.data.data),
    })

    // console.log("cartData___________", cartData)

    const addressData = data?.data?.billing_shipping?.billing
    const addressEmailData = data?.data?.billing_shipping?.email
    // console.log("address", JSON.stringify(data?.data, null, 2))
    console.log("addressEmailData^^^^^^^^^^^^^^^", addressEmailData)

    const { mutateAsync: billingAddressMutate, isPending } = useMutation({
        mutationFn: (values) => billingAddress(
            {
                billing_first_name: values.billing_first_name,
                billing_last_name: values.billing_last_name,
                billing_email: values.billing_email,
                billing_phone: values.billing_phone,
                billing_address_1: values.billing_address_1,
                billing_country: "US",
                billing_state: values.billing_state,
                billing_city: values.billing_city,
                billing_postcode: values.billing_postcode,
                billing_company: values.billing_company,
            }
        ),

        onSuccess: () => {
            refetch()
        }
    })




    const { mutate: stateUpdate } = useMutation({
        mutationFn: (values) => updateState(
            {
                billing: {
                    billing_first_name: values.billing_first_name ?? "",
                    billing_last_name: values.billing_last_name ?? "",
                    billing_email: values.billing_email ?? "",
                    billing_phone: values.billing_phone ?? "",
                    billing_address_1: values.billing_address_1 ?? "",
                    billing_country: "US",
                    billing_state: values.billing_state ?? "",
                    billing_city: values.billing_city ?? "",
                    billing_postcode: values.billing_postcode ?? "",
                    billing_company: values.billing_company ?? "",
                },
                "shipping": {
                    "shipping_first_name": values.billing_first_name ?? "",
                    "shipping_last_name": values.billing_last_name ?? "",
                    "shipping_address_1": values.billing_address_1 ?? "",
                    "shipping_address_2": "",
                    "shipping_country": "US",
                    "shipping_city": values.billing_city ?? "",
                    "shipping_state": values.billing_state ?? "",
                    "shipping_postcode": values.billing_postcode ?? ""
                },
                "ship_to_billing_address": 1,
                "ship_to_different_address": 0
            }
        ),

        onSuccess: (data) => {
            queryClient.setQueryData(["myCart"],
                (prevUsers: [] | undefined) => (data.data.data)

            )
            // refetch()
        }
    })

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            stateUpdate({
                billing_first_name: addressData?.first_name ?? "",
                billing_last_name: addressData?.last_name ?? "",
                billing_email: addressEmailData ? addressEmailData : addressData?.email ? addressData?.email  :"",
                billing_phone: addressData?.phone ?? "",
                billing_address_1: addressData?.address_1 ?? "",
                billing_country: addressData?.country,
                billing_state: addressData?.state ?? "",
                billing_city: addressData?.city ?? "",
                billing_postcode: addressData?.postcode ?? "",
                billing_company: addressData?.company ?? "",
            })
        })
        stateUpdate({
            billing_first_name: addressData?.first_name ?? "",
            billing_last_name: addressData?.last_name ?? "",
            billing_email: addressEmailData ? addressEmailData : addressData?.email ? addressData?.email  :"",
            billing_phone: addressData?.phone ?? "",
            billing_address_1: addressData?.address_1 ?? "",
            billing_country: addressData?.country,
            billing_state: addressData?.state ?? "",
            billing_city: addressData?.city ?? "",
            billing_postcode: addressData?.postcode ?? "",
            billing_company: addressData?.company ?? "",
        })
        return unsubscribe()
    }, [addressData])

    if (isLoading) {
        return (<Loader />)
    }

    return (
        <KeyboardAvoidingView
            style={{flex:1}}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Use 'padding' for iOS and 'height' for Android
            >
            <ScrollView >
                <Formik
                    
                    initialValues={{
                        billing_first_name: addressData?.first_name ?? "",
                        billing_last_name: addressData?.last_name ?? "",
                        billing_email: addressEmailData ? addressEmailData : addressData?.email ? addressData?.email  :"",
                        billing_phone: addressData?.phone ?? "",
                        billing_address_1: addressData?.address_1 ?? "",
                        billing_country: addressData?.country,
                        billing_state: addressData?.state ?? "",
                        billing_city: addressData?.city ?? "",
                        billing_postcode: addressData?.postcode ?? "",
                        billing_company: addressData?.company ?? "",
                    }}
                    onSubmit={async (values, { setSubmitting }) => {
                        try {
                            if (route?.params?.isFromCart) {
                                return navigation.navigate({
                                    name: "shipping-method",
                                    params: { billing_address: { ...values, billing_country: "US" }, isFromCart: true }
                                } as never)
                            }
                            
                            await billingAddressMutate(values)
                            if (!data.success) {
                                if (typeof data?.message == "string") {
                                    return Toast.show(data?.message, Toast.LONG);
                                } else {

                                    return Toast.show(Object.values(data?.message).toString(), Toast.LONG);
                                }
                            }
                            setSubmitting(false)
                            // navigation.navigate("shipping-address" as never)
                            queryClient.invalidateQueries({ queryKey: ['address'] })

                            if (route?.params?.isFromCart) {
                                navigation.navigate({
                                    name: "shipping-method",
                                    params: { billing_address: { ...values, billing_country: "US" }, isFromCart: true }
                                } as never)
                            }
                            if (!route?.params?.isFromCart) {
                                navigation.goBack()
                            }
                        } catch (error) {
                            console.log("error", error)
                        }
                    }}
                    validationSchema={billingAddressSchema}
                    enableReinitialize
                >

                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting, dirty }) => {
                        // console.log("val", values)
                        // console.log("err", errors)
                        return (
                            <Box>
                                {/* <CouponCard title='Billing Address' /> */}

                                <BgCard sx={{
                                    marginTop: 16,
                                    marginBottom:30
                                }}>
                                    {/* <CollapsibleView isOpen={true} height={Platform.OS == "ios" ? 748 : 848} textVarian='h3' title='Billing Address'> */}
                                    <Box isRow justify='space-between' sx={{ padding: 8 }}>
                                        <Box>
                                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                                <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                                            </TouchableOpacity>
                                        </Box>
                                        <Typography variant='h3' align='center' font='bold' text='Billing Address' sx={{ flex: 1, marginRight: 24 }} />
                                    </Box>
                                    <LineSepreter height={1} sx={{ marginTop: 12 }} />

                                    <InputField
                                        label='First Name'
                                        isRequired
                                        handleChange={handleChange("billing_first_name")}
                                        handleBlur={handleBlur("billing_first_name")}
                                        value={values.billing_first_name}
                                        error={touched.billing_first_name && errors.billing_first_name}
                                    />

                                    <InputField
                                        label='Last Name'
                                        isRequired
                                        handleChange={handleChange("billing_last_name")}
                                        handleBlur={handleBlur("billing_last_name")}
                                        value={values.billing_last_name}
                                        error={touched.billing_last_name && errors.billing_last_name}
                                    />

                                    <InputField
                                        label='Email Address'
                                        isRequired
                                        handleChange={handleChange("billing_email")}
                                        handleBlur={handleBlur("billing_email")}
                                        value={values.billing_email}
                                        error={touched.billing_email && errors.billing_email}
                                        keyboardType={"email-address"}
                                    />

                                    <InputField
                                        label='Phone'
                                        isRequired
                                        handleChange={handleChange("billing_phone")}
                                        handleBlur={handleBlur("billing_phone")}
                                        value={values.billing_phone}
                                        error={touched.billing_phone && errors.billing_phone}
                                        keyboardType={Platform.OS === 'ios' ? "number-pad" : "numeric"}
                                    />

                                    <InputField
                                        label='Street Address'
                                        isRequired
                                        handleChange={handleChange("billing_address_1")}
                                        handleBlur={handleBlur("billing_address_1")}
                                        value={values.billing_address_1}
                                        error={touched.billing_address_1 && errors.billing_address_1}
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
                                            handleChange("billing_state")(v)
                                            stateUpdate(
                                                { ...values, "billing_state": v }
                                            )
                                        }}
                                        // value={State.find(s=> s.value == values.billing_state)?.label}
                                        value={StateValue(values.billing_state)}
                                        error={touched.billing_state && errors.billing_state}
                                        label='Select State' options={
                                            State.map((data) => (
                                                {
                                                    label: data?.label,
                                                    value: data?.value
                                                }
                                            ))
                                        } />

                                    <Box isRow justify='space-between' sx={{ gap: 16 }}>
                                        <InputField
                                            label='City'
                                            isRequired
                                            handleChange={handleChange("billing_city")}
                                            handleBlur={handleBlur("billing_city")}
                                            value={values.billing_city}
                                            error={touched.billing_city && errors.billing_city}
                                            sx={{ flex: 1 }}
                                        />

                                        <InputField
                                            label='ZIP Code'
                                            isRequired
                                            handleChange={handleChange("billing_postcode")}
                                            handleBlur={handleBlur("billing_postcode")}
                                            value={values.billing_postcode}
                                            error={touched.billing_postcode && errors.billing_postcode}
                                            sx={{ flex: 1 }}
                                        />
                                    </Box>

                                    <InputField
                                        label='Company Name (Optional)'
                                        handleChange={handleChange("billing_company")}
                                        handleBlur={handleBlur("billing_company")}
                                        value={values.billing_company}
                                        error={touched.billing_company && errors.billing_company}
                                    />

                                    {/* </CollapsibleView> */}
                                </BgCard>

                                {
                                    route?.params?.isFromCart
                                        ? <BgCard sx={{
                                            marginTop: 16,
                                            borderRadius: 6
                                        }}>

                                        </BgCard>
                                        : null
                                }

                                <PrimaryBtn
                                    isSubmitting={isSubmitting}
                                    label={route?.params?.isFromCart ? 'Next Step' : "Save Address"}
                                    handlePress={() => {

                                        handleSubmit()
                                        setIsDurty(dirty)

                                    }} sx={{ margin: 16,height:45,justifyContent:"center" }} />
                            </Box>
                        )
                    }}
                </Formik>
            </ScrollView>
        </KeyboardAvoidingView>
       
    )
}

export default BillingAddress

const styles = StyleSheet.create({})