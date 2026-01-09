import { ActivityIndicator, Alert, Linking, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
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
import InputRadio from 'components/input/inputRadio'
import CouponCard from 'sections/couponCard'
import CollapsibleView from 'components/collapseView/collapsView'
import CartSummary from 'sections/cartSummary'
import { CommonActions, StackActions, useNavigation, useRoute } from '@react-navigation/native'
import Font from 'constants/font'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { address, clearCheckout, paymentInfo } from 'httpApi/apiRequest'
import Loader from 'sections/loader'
import { Formik } from 'formik'
import { number, object, string } from 'yup'
import { isPlatformPaySupported, PlatformPay, useStripe } from '@stripe/stripe-react-native'
import { useGlobalContext } from 'context/globleContaxt'
import { StateValue } from 'utils/stateUtil'
import ModalView from 'components/modal/modal'
import SecondryBtn from 'components/button/secondryBtn'
import Config from 'config'


let paymentSchema = object({
    type: string().label("Type"),
    card_number: string().required().label("Card Number"),
    cvc: string().required().label("CVC"),
    expire: string().required().label("Expire")
});

const PaymentInfo = () => {
    const navigation = useNavigation()
    const { user } = useGlobalContext()
    const queryClient = useQueryClient()
    const { initPaymentSheet, presentPaymentSheet, confirmPlatformPayPayment } = useStripe();
    const [isApplePaySupported, setIsApplePaySupported] = useState(false);
    const route = useRoute()
    const [paymentModal, setPaymentModal] = useState(false)
    const [loader, setLoader] = useState(false)

   

    useEffect(() => {
        (async function () {
            const isAppleSupo = await isPlatformPaySupported();
            console.log("isPlatformPaySupported", isAppleSupo);
            setIsApplePaySupported(await isPlatformPaySupported());
        })();
    }, [isPlatformPaySupported]);


    const { billing_address, shipping_address, orderAddress } = route?.params
 

    const onCheckoutApple = async (paymentIntent = "", data) => {
        const { error: confirmError } = await confirmPlatformPayPayment(
            paymentIntent,
            {
                applePay: {
                    cartItems: [
                        {
                            label: user!.displayName,
                            amount: '14.00',
                            paymentType: PlatformPay.PaymentType.Immediate,
                        },
                    ],
                    merchantCountryCode: 'US',
                    currencyCode: 'USD',
                },
            }
        );
        if (confirmError) {
            Alert.alert(confirmError?.localizedMessage || "error while payment");
        } else {
            Alert.alert(`Payment  is successful! `)
            await queryClient.invalidateQueries({ queryKey: ['myCart'] })
            await clearCheckout()
            navigation.navigate({ name: "order-success", params: { orderId: data?.data?.order_id } } as never)
        }
    }


    const onCheckout = async (paymentIntent = "", data) => {
        console.log("paymentData", data)
        try {
            // 2. Initialize the Payment sheet
            const initResponse = await initPaymentSheet({
                merchantDisplayName: user!.displayName,
                paymentIntentClientSecret: paymentIntent,
            });

            if (initResponse.error) {
                console.log(initResponse.error);
             
                setPaymentModal(true)
                return;
            }

            // 3. Present the Payment Sheet from Stripe
            const paymentResponse = await presentPaymentSheet();

            if (paymentResponse.error) {
               
                setPaymentModal(true)
            } else {
                console.log('Success', 'Your order is confirmed!');
                // await queryClient.invalidateQueries({ queryKey: ['myCart'] })
                await clearCheckout()
                navigation.navigate({ name: "order-success", params: { orderId: data?.data.order_id } } as never)

            }
        } catch (err) {
            // navigation.navigate('Cart', { screen: 'my-cart' });
            setPaymentModal(true)
            console.log("setPaymentModal error", err)

        } finally {
            setLoader(false)
        }
    }
   
    return (
        <>  
             {loader && 
                <View style={{position:'absolute', top:0, bottom:0, left:0, right:0, zIndex:1, height:'100%', backgroundColor:"#fff", opacity:0.8}}>
                    <ActivityIndicator size={'large'} color={Colors.primary} style={{ margin: "auto" }} />
                </View>
            }
            <ScrollView>
                <Formik
                    initialValues={{
                        ship_to_billing_address: "1",
                        payment_method: "stripe",
                        type: "card",
                        card_number: "4242424242424242",
                        cvc: "123",
                        payment_by: "stripe",
                        expire: "02/25",
                        exp_month: "02",
                        exp_year: "25"
                    }}
                    onSubmit={async (values) => {
                        console.log("onSubmit called")
                        setLoader(true)
                        // navigation.navigate({ name: "order-success", params: { orderId: 78 } } as never)
                        // return 
                        try {
                            //await onCheckout('', 'data')
                            let paymentData = {
                                "billing_first_name": billing_address.billing_first_name,
                                "billing_last_name": billing_address.billing_last_name,
                                "billing_email": billing_address.billing_email,
                                "billing_phone": billing_address.billing_phone,
                                "billing_address_1": billing_address.billing_address_1,
                                "billing_country": "US",
                                "billing_city": billing_address.billing_city,
                                "billing_state": billing_address.billing_state,
                                "billing_postcode": billing_address.billing_postcode,
                                "payment_method": "stripe",
                                "type": "card",
                                ...(orderAddress == "shipToDifferentAddress" ? {
                                    dropship: shipping_address?.dropship,
                                    ship_to_different_address: 1,
                                    ship_to_billing_address: 0,
                                    shipping_first_name: shipping_address?.shipping_first_name ?? "",
                                    shipping_last_name: shipping_address?.shipping_last_name ?? "",
                                    // shipping_email: shipping_address?.email ?? "",
                                    shipping_phone: shipping_address?.phone ?? "",
                                    shipping_address_1: shipping_address?.shipping_address_1 ?? "",
                                    shipping_country: shipping_address?.shipping_country ?? "",
                                    shipping_state: shipping_address?.shipping_state ?? "",
                                    shipping_city: shipping_address?.shipping_city ?? "",
                                    shipping_postcode: shipping_address?.shipping_postcode ?? "",
                                    shipping_company: shipping_address?.shipping_company ?? "",
                                }
                                    : { ship_to_billing_address: 1, 
                                        ship_to_different_address: 0 })
                            }
                            console.log("paymentData :", paymentData)

                            const { data } = await paymentInfo(paymentData)
                            console.log("paymentData response:", data)

                            queryClient.setQueryData(["myCart"],
                                (prevUsers: [] | undefined) => (
                                    {
                                        ...prevUsers,
                                        items: [],
                                        cart_total: 0
                                    })
                            )

                            if (!data.success) {
                                setLoader(false)
                                return Alert.alert(data?.message)
                            }

                            if (values.payment_by == "Apple pay") {
                                await onCheckoutApple(data?.data?.payment_intent_secret, data)
                            } else {
                                await onCheckout(data?.data?.payment_intent_secret, data)
                            }
                           

                        } catch (error) {
                            setLoader(false)
                            console.log("error", error)
                        }

                    }}
                    validationSchema={paymentSchema}
                    enableReinitialize
                >
                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => {
                        // console.log("val", values)
                        // console.log("err", errors)
                        return (
                            <Box>
                                <CouponCard title='Payment Info' />
                                <BgCard sx={{
                                    marginTop: 24,
                                }}>
                                    <Box isRow>
                                        <Typography variant='h3' font='bold'>Billing Address</Typography>
                                        <TouchableOpacity style={{ marginLeft: "auto" }} onPress={() => navigation.navigate({
                                            name: "billing-address",
                                            params: { isFromCart: true }
                                        } as never)}>
                                            <Typography variant='h6' color='textPrimary' sx={{ marginLeft: "auto" }}>(change)</Typography>
                                        </TouchableOpacity>
                                    </Box>
                                    <LineSepreter height={1} sx={{ marginTop: 16 }} />
                                    <Box isRow sx={{ marginTop: 8, gap: 6, flexWrap: "wrap" }}>
                                        <Typography variant='h6' >{billing_address?.billing_first_name},</Typography>
                                        <Typography variant='h6' >{billing_address?.billing_last_name},</Typography>
                                        <Typography variant='h6'>{billing_address?.billing_email},</Typography>
                                        <Typography variant='h6'>{billing_address?.billing_phone} </Typography>
                                    </Box>

                                    <Box isRow sx={{ marginTop: 12, gap: 6, flexWrap: "wrap" }}>
                                        <Typography variant='h6'>{billing_address?.billing_postcode}, </Typography>
                                        <Typography variant='h6'>{billing_address?.billing_city}, </Typography>
                                        <Typography variant='h6'>{billing_address?.billing_address_1}, </Typography>
                                        <Typography variant='h6'>{StateValue(billing_address?.billing_state)}, </Typography>
                                        <Typography variant='h6'>{billing_address?.billing_country} </Typography>
                                    </Box>
                                </BgCard>

                                <BgCard sx={{
                                    marginTop: 24,
                                }}>
                                    <Box isRow >
                                        <Typography variant='h3' font='bold'>Shipping Address</Typography>
                                        <TouchableOpacity style={{ marginLeft: "auto" }} onPress={() => navigation.navigate({
                                            name: "shipping-method",
                                            params: { billing_address: billing_address, isFromCart: true }
                                        } as never)}>
                                            <Typography variant='h6' color='textPrimary'>(change)</Typography>
                                        </TouchableOpacity>
                                    </Box>
                                    <LineSepreter height={1} sx={{ marginTop: 16 }} />


                                    <Box isRow sx={{ marginTop: 8, gap: 6, flexWrap: "wrap" }}>
                                        <Typography variant='h6' >{shipping_address?.shipping_first_name}</Typography>
                                        <Typography variant='h6'>{shipping_address?.shipping_last_name},</Typography>
                                        <Typography variant='h6'>{billing_address?.billing_phone} </Typography>
                                    </Box>

                                    <Box isRow sx={{ marginTop: 12, gap: 6, flexWrap: "wrap" }}>
                                        <Typography variant='h6'>{shipping_address?.shipping_postcode}, </Typography>
                                        <Typography variant='h6'>{shipping_address?.shipping_city}, </Typography>
                                        <Typography variant='h6'>{shipping_address?.shipping_address_1}, </Typography>
                                        <Typography variant='h6'>{StateValue(shipping_address?.shipping_state)}, </Typography>
                                        <Typography variant='h6'>{shipping_address?.shipping_country} </Typography>
                                    </Box>

                                </BgCard>

                                <BgCard sx={{
                                    marginTop: 24,
                                }}>
                                    <CollapsibleView
                                        isOpen={true}
                                        // height={450}
                                        height={Config.development === "staging" ? 270 : 150}
                                        textVarian='h3'
                                        title='Payment Method'
                                    >

                                        <LineSepreter height={1} sx={{ marginTop: 4 }} />


                                        <InputRadio
                                            handleChange={handleChange("payment_by")}
                                            isCheckIcon
                                            value={isApplePaySupported ? null : "Credit Card"}
                                            textFont='bold' sx={{}} options={
                                                [
                                                    { label: "Credit Card", value: "Credit Card" },
                                                    { label: "Apple pay", value: "Apple pay" }
                                                ].filter(list => list.value == "Apple pay" ? isApplePaySupported : true)
                                            }
                                        />

                                        {Config.development === "staging" && (
                                            <Box sx={{ backgroundColor: Colors.neutral, marginTop: 16, padding: 16, borderRadius: 6 }}>
                                                <Typography variant='h5'>
                                                    Pay with your credit card via Stripe. TEST MODE ENABLED. In test mode, you can use the card number 4242424242424242 with any CVC and a valid expiration date or check the
                                                    <Typography variant='h5' color='textPrimary' > Testing Stripe documentation</Typography>  for more card numbers.
                                                </Typography>
                                            </Box>
                                        )}

                                        <Typography variant='span' sx={{ marginTop: 16 }}>
                                            Your personal data will be used to process your order, support your experience throughout this website, and for other purposes
                                       
                                        </Typography>

                                        <Box isRow sx={{ marginTop: 1 }}>
                                            <Typography variant='span'>described in our</Typography>
                                            <TouchableOpacity onPress={() => Linking.openURL(Config.privacyPolicy)}>
                                                <Typography variant='span' color='primary'> privacy policy</Typography>
                                            </TouchableOpacity>
                                                <Typography variant='span'>.</Typography>
                                        </Box>
                                    </CollapsibleView>

                                </BgCard>
                                <PrimaryBtn sx={{ margin: 16, marginTop: 32 }}
                                    isSubmitting={isSubmitting}
                                    handlePress={() => handleSubmit()}
                                    label='Process Order'>
                                </PrimaryBtn>
                                <BgCard sx={{
                                    marginTop: 16,
                                    borderRadius: 6,
                                    marginBottom: 32
                                }}>

                                    {/* <CollapsibleView height={296} textVarian='h3' title='Cart Summary'> */}
                                    <CartSummary addHeight={24} />
                                    {/* </CollapsibleView> */}
                                </BgCard>
                            </Box>
                        )
                    }}
                </Formik>
            </ScrollView >

            <ModalView modalVisible={paymentModal} setModalVisible={() => navigation.navigate('Cart', { screen: 'My Cart'})}>
                <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 }}>
                    Your payment has been canceled. Go to my order and pay again.
                </Typography>
                <Box isRow justify='center' sx={{ width: "100%", gap: 16, marginTop: 24, marginBottom: 24 }}>
                 
                    <PrimaryBtn handlePress={() => navigation.navigate('Cart', { screen: 'My Cart' })}>
                        <Typography variant='h5' color='white' >
                            Okay
                        </Typography>
                    </PrimaryBtn>
                </Box>
            </ModalView>
        </>
        

        
    )
}

export default PaymentInfo

const styles = StyleSheet.create({})