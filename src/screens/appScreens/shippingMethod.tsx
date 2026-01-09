import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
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
import CollapsibleView from 'components/collapseView/collapsView'
import CartSummary from 'sections/cartSummary'
import CouponCard from 'sections/couponCard'
import { useNavigation, useRoute } from '@react-navigation/native'
import InputDropdown from 'components/input/inputDropdown'
import { object, string } from 'yup'
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { address, getCart, shippingAddress, updateState } from 'httpApi/apiRequest'
import Loader from 'sections/loader'
import { Formik } from 'formik'
import { State, StateValue } from 'utils/stateUtil'
import useCartList from 'httpApi/hooks/useCartListing'

let shippingMethodSchema = object({
    shipping_first_name: string().required().label("First Name"),
    shipping_last_name: string().required().label("Last Name"),
    shipping_address_1: string().required().label("Street Address"),
    shipping_state: string().required().label("State"),
    shipping_city: string().required().label("City"),
    shipping_postcode: string().required().label("ZIP Code").min(5).max(5),
    shipping_company: string().label("Company Name"),
});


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

const ShippingMethod = () => {
    const navigation = useNavigation()
    const route = useRoute()
    const [orderAddress, setOrderAddress] = useState("shipToBillingAddress")
    const [shippingAddressData, setShippingAddressData] = useState({})
    const [isDurty, setIsDurty] = useState()
    const queryClient = useQueryClient()
    const billing_address = route.params?.billing_address;
    // console.log("billing_address", isFromCart)
    // console.log("orderAddress", isFromCart)
    // console.log("billingAdddresss_______________________________", billing_address)
    // console.log("sippingAdddresssData_________________", shippingAddressData)


    const { data, isLoading } = useQuery({
        queryKey: ["address"],
        queryFn: async () => (await address())?.data,
    })

    console.log("addressData_______________", JSON.stringify(data.data.billing_shipping.shipping))

    // const { data: cartData, refetch, isFetching } = useQuery({
    //     queryKey: ["myCart"],
    //     queryFn: () => getCart().then(d => d.data.data),
    // })
    const { data: cartData, refetch, isFetching } = useCartList()


    const { mutateAsync: shippingMethod, isPending } = useMutation({
        mutationFn: (values) => shippingAddress(
            {
                dropship: values.dropship ? "Yes" : "",
                shipping_first_name: values.shipping_first_name,
                shipping_last_name: values.shipping_last_name,
                shipping_address_1: values.shipping_address_1,
                shipping_country: "US",
                shipping_state: values.shipping_state,
                shipping_city: values.shipping_city,
                shipping_postcode: values.shipping_postcode,
                shipping_company: values.shipping_company,
            }
        ),

        onSuccess: (data) => {
            console.log("daata____________", data.data)
            refetch()
        }
    })


    //  const stateUpdate = 
    //     (values) => updateState(
    //         {
    //             billing: {
    //                 dropship: billing_address?.dropship ?? "",
    //                 billing_first_name: billing_address?.billing_first_name ?? "",
    //                 billing_last_name: billing_address?.billing_last_name ?? "",
    //                 billing_email: billing_address?.billing_email ?? "",
    //                 billing_phone: billing_address?.billing_phone ?? "",
    //                 billing_address_1: billing_address?.billing_address_1 ?? "",
    //                 billing_country: billing_address?.billing_country ?? "",
    //                 billing_state: billing_address?.billing_state ?? "",
    //                 billing_city: billing_address?.billing_city ?? "",
    //                 billing_postcode: billing_address?.billing_postcode ?? "",
    //                 billing_company: billing_address?.billing_company ?? "",
    //             },
    //             "shipping": {
    //                 dropship: values?.dropship ? "Yes" : "",
    //                 shipping_first_name: values?.shipping_first_name ?? "",
    //                 shipping_last_name: values?.shipping_last_name ?? "",
    //                 shipping_address_1: values?.shipping_address_1 ?? "",
    //                 shipping_country: "US",
    //                 shipping_state: values?.shipping_state ?? "",
    //                 shipping_city: values?.shipping_city ?? "",
    //                 shipping_postcode: values?.shipping_postcode ?? "",
    //                 shipping_company: values?.shipping_company ?? "",
    //             },
    //             "ship_to_billing_address": orderAddress == "shipToBillingAddress" ? 1 : 0,
    //             "ship_to_different_address": orderAddress == "shipToBillingAddress" ? 0 : 1
    //         }
    //     )

    const { mutate: stateUpdate } = useMutation({
        mutationFn: (values = {}) => updateState(
            {
                billing: {
                    dropship: billing_address?.dropship ?? "",
                    billing_first_name: billing_address?.billing_first_name ?? "",
                    billing_last_name: billing_address?.billing_last_name ?? "",
                    billing_email: billing_address?.billing_email ?? "",
                    billing_phone: billing_address?.billing_phone ?? "",
                    billing_address_1: billing_address?.billing_address_1 ?? "",
                    billing_country: billing_address?.billing_country ?? "",
                    billing_state: billing_address?.billing_state ?? "",
                    billing_city: billing_address?.billing_city ?? "",
                    billing_postcode: billing_address?.billing_postcode ?? "",
                    billing_company: billing_address?.billing_company ?? "",
                },
                "shipping": {
                    dropship: values?.dropship ? "Yes" : "",
                    shipping_first_name: values?.shipping_first_name ?? "",
                    shipping_last_name: values?.shipping_last_name ?? "",
                    shipping_address_1: values?.shipping_address_1 ?? "",
                    shipping_country: "US",
                    shipping_state: values?.shipping_state ?? "",
                    shipping_city: values?.shipping_city ?? "",
                    shipping_postcode: values?.shipping_postcode ?? "",
                    shipping_company: values?.shipping_company ?? "",
                },
                "ship_to_billing_address": orderAddress == "shipToBillingAddress" ? 1 : 0,
                "ship_to_different_address": orderAddress == "shipToBillingAddress" ? 0 : 1
            }
        ),

        onSuccess: (data) => {
            console.log("stateData_______________", data.data)

            queryClient.setQueryData(["myCart"],
                (prevUsers: [] | undefined) => (data?.data?.data)
            )
            // refetch()
        }
    })

    // console.log("isFromCart", isFromCart)
    // console.log("route?.params?.isFromCartr**********************************************", route?.params?.isFromCart)

    useEffect(() => {

        const unsubscribe = navigation.addListener('focus', () => {
            if (orderAddress == "shipToBillingAddress") {
                setShippingAddressData({
                    dropship: billing_address?.dropship ?? "",
                    first_name: billing_address?.billing_first_name ?? "",
                    last_name: billing_address?.billing_last_name ?? "",
                    email: billing_address?.billing_email ?? "",
                    address_1: billing_address?.billing_address_1 ?? "",
                    country: billing_address?.billing_country ?? "",
                    state: billing_address?.billing_state ?? "",
                    city: billing_address?.billing_city ?? "",
                    postcode: billing_address?.billing_postcode ?? "",
                    company: billing_address?.billing_company ?? "",
                })
                //  stateUpdate()
                // shippingMethod({
                //     shipping_first_name: billing_address?.billing_first_name ?? "",
                //     shipping_last_name: billing_address?.billing_last_name ?? "",
                //     shipping_email: billing_address?.billing_email ?? "",
                //     shipping_address_1: billing_address?.billing_address_1 ?? "",
                //     shipping_country: billing_address?.billing_country ?? "",
                //     shipping_state: billing_address?.billing_state ?? "",
                //     shipping_city: billing_address?.billing_city ?? "",
                //     shipping_postcode: billing_address?.billing_postcode ?? "",
                //     shipping_company: billing_address?.billing_company ?? "",
                // })
            } else {

                setShippingAddressData(data?.data?.billing_shipping?.shipping)
                
                stateUpdate({
                    // dropship: shippingAddressData?.dropship ?? "",
                    shipping_first_name: data?.data?.billing_shipping?.shipping.first_name ?? "",
                    shipping_last_name: data?.data?.billing_shipping?.shipping?.last_name ?? "",
                    shipping_email: data?.data?.billing_shipping?.shipping?.email ?? "",
                    shipping_address_1: data?.data?.billing_shipping?.shipping?.address_1 ?? "",
                    shipping_country: data?.data?.billing_shipping?.shipping?.country ?? "",
                    shipping_state: data?.data?.billing_shipping?.shipping?.state ?? "",
                    shipping_city: data?.data?.billing_shipping?.shipping?.city ?? "",
                    shipping_postcode: data?.data?.billing_shipping?.shipping?.postcode ?? "",
                    shipping_company: data?.data?.billing_shipping?.shipping?.company ?? "",
                })
            }
        });

        if (orderAddress == "shipToBillingAddress") {
            setShippingAddressData({
                dropship: billing_address?.dropship ?? "",
                first_name: billing_address?.billing_first_name ?? "",
                last_name: billing_address?.billing_last_name ?? "",
                email: billing_address?.billing_email ?? "",
                address_1: billing_address?.billing_address_1 ?? "",
                country: billing_address?.billing_country ?? "",
                state: billing_address?.billing_state ?? "",
                city: billing_address?.billing_city ?? "",
                postcode: billing_address?.billing_postcode ?? "",
                company: billing_address?.billing_company ?? "",
            })
            // shippingMethod({
            //     shipping_first_name: billing_address?.billing_first_name ?? "",
            //     shipping_last_name: billing_address?.billing_last_name ?? "",
            //     shipping_email: billing_address?.billing_email ?? "",
            //     shipping_address_1: billing_address?.billing_address_1 ?? "",
            //     shipping_country: billing_address?.billing_country ?? "",
            //     shipping_state: billing_address?.billing_state ?? "",
            //     shipping_city: billing_address?.billing_city ?? "",
            //     shipping_postcode: billing_address?.billing_postcode ?? "",
            //     shipping_company: billing_address?.billing_company ?? "",
            // })
        } else {
            setShippingAddressData(data?.data?.billing_shipping?.shipping)
            // shippingMethod(data?.data?.billing_shipping?.shipping)
        }
        stateUpdate(
            {
                // dropship: shippingAddressData?.dropship ?? "",
                shipping_first_name: data?.data?.billing_shipping?.shipping.first_name ?? "",
                shipping_last_name: data?.data?.billing_shipping?.shipping?.last_name ?? "",
                shipping_email: data?.data?.billing_shipping?.shipping?.email ?? "",
                shipping_address_1: data?.data?.billing_shipping?.shipping?.address_1 ?? "",
                shipping_country: data?.data?.billing_shipping?.shipping?.country ?? "",
                shipping_state: data?.data?.billing_shipping?.shipping?.state ?? "",
                shipping_city: data?.data?.billing_shipping?.shipping?.city ?? "",
                shipping_postcode: data?.data?.billing_shipping?.shipping?.postcode ?? "",
                shipping_company: data?.data?.billing_shipping?.shipping?.company ?? "",
            }
        )
        return unsubscribe;
    }, [orderAddress, billing_address])


    if (isLoading) {
        return (<Loader />)
    }

    return (
        <KeyboardAvoidingView
      style={{flex:1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Use 'padding' for iOS and 'height' for Android
      >
        <ScrollView>
            {/* <CouponCard title="Shipping Method" /> */}

            <Formik
                initialValues={{
                    dropship: shippingAddressData?.dropship ?? "",
                    shipping_first_name: shippingAddressData?.first_name ?? "",
                    shipping_last_name: shippingAddressData?.last_name ?? "",
                    shipping_email: shippingAddressData?.email ?? "",
                    shipping_address_1: shippingAddressData?.address_1 ?? "",
                    shipping_country: shippingAddressData?.country ?? "",
                    shipping_state: shippingAddressData?.state ?? "",
                    shipping_city: shippingAddressData?.city ?? "",
                    shipping_postcode: shippingAddressData?.postcode ?? "",
                    shipping_company: shippingAddressData?.company ?? "",
                }}
                onSubmit={async (values, { setSubmitting }) => {
                    try {
                        if (route?.params?.isFromCart) {
                            return navigation.navigate({
                                name: "payment-info",
                                params: {
                                    billing_address,
                                    shipping_address: { ...values, shipping_country: "US" },
                                    isFromCart: true,
                                    orderAddress,
                                }
                            } as never)
                        }

                       
                        await shippingMethod(values)



                        queryClient.invalidateQueries({ queryKey: ['address'] })

                        if (route?.params?.isFromCart) {
                            return navigation.navigate({
                                name: "payment-info",
                                params: {
                                    billing_address,
                                    shipping_address: { ...values, shipping_country: "US" },
                                    isFromCart: true,
                                    orderAddress,
                                }
                            } as never)
                        }

                        setSubmitting(false)
                        // console.log("shippingAddress", data)
                        // navigation.navigate("payment-info" as never)
                    } catch (error) {
                        console.log("error", error)
                    }
                }}

                validationSchema={orderAddress == "shipToDifferentAddress" ? shippingMethodSchema : ""}
                enableReinitialize
            >

                {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting, dirty, isValid }) => {
                    // console.log("val", values)
                    // console.log("err", errors)
                    return (
                        <Box>
                            <BgCard sx={{
                                marginTop: 16,
                            }}>
                                

                                <Box isRow justify='space-between' sx={{ padding: 8 }}>
                                    <Box>
                                        <TouchableOpacity onPress={() => navigation.goBack()}>
                                            <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                                        </TouchableOpacity>
                                    </Box>
                                    <Typography variant='h3' align='center' font='bold' text='Shipping Method' sx={{ flex: 1, marginRight: 24 }} />
                                </Box>

                                <LineSepreter height={1} sx={{ marginTop: 12 }} />

                                <Box isRow sx={{ flexWrap: "wrap", gap: 8, marginTop: 12 }}>
                                    <InputCheckBox
                                        borderColor='neutral'
                                        label='Ship to a billing address'
                                        value={orderAddress == "shipToBillingAddress"}
                                        handleChange={() => setOrderAddress("shipToBillingAddress")}
                                    />
                                    <InputCheckBox
                                        borderColor={"neutral"}
                                        label='Ship to a different address'
                                        value={orderAddress == "shipToDifferentAddress"}
                                        handleChange={() => setOrderAddress("shipToDifferentAddress")}
                                    />
                                </Box>
                                {
                                    orderAddress == "shipToBillingAddress"
                                        ? ""
                                        : <Box>
                                            <InputCheckBox
                                                sx={{ marginTop: 7 }}
                                                borderColor={"neutral"}
                                                label='Is this a drop ship?'
                                                handleChange={handleChange("dropship")}
                                            />
                                            <InputField
                                                sx={{ marginTop: 12 }}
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
                                                    handleChange={handleChange("shipping_email")}
                                                    handleBlur={handleBlur("shipping_email")}
                                                    value={values.shipping_email}
                                                    error={touched.shipping_email && errors.shipping_email}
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

                                            {/* <InputField
                        label='State'
                        isRequired
                    /> */}
                                            <InputDropdown
                                                isRequired
                                                handleChange={(v) => {
                                                    console.log("valiiii________", v)
                                                    handleChange("shipping_state")(v)
                                                    stateUpdate({ ...values, "shipping_state": v })
                                                }
                                                }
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
                                        </Box>
                                }
                                {/* </CollapsibleView> */}
                            </BgCard>
                            <BgCard sx={{
                                marginTop: 16,
                                borderRadius: 6
                            }}>
                                <CartSummary
                                    addHeight={24}
                                >
                                    {/* <Box isRow justify='space-between' sx={{ marginTop: 8, height: 16 }} >
                                        <Typography variant='h6' >Sales Tax</Typography>
                                        <Typography variant='h6' > $1.35</Typography>
                                    </Box> */}
                                </CartSummary>
                            </BgCard>
                            <PrimaryBtn isSubmitting={isSubmitting}
                                label={route?.params?.isFromCart ? 'Next Step' : 'Save Address'}
                                handlePress={() => {
                                    handleSubmit()
                                    setIsDurty(dirty || !Boolean(values?.shipping_first_name))
                                }} sx={{ margin: 16 }} />
                        </Box>
                    )
                }}
            </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
        
    )
}

export default ShippingMethod

const styles = StyleSheet.create({})