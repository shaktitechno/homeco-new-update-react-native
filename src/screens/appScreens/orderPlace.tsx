import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import Typography from 'components/typography/typography'
import LineSepreter from 'components/sepreter/lineSepreter'
import PrimaryBtn from 'components/button/primaryBtn'
import { useNavigation } from '@react-navigation/native'
import CollapsibleViewPlusMines from 'components/collapseView/collapsViewPlus'
import { useQuery } from '@tanstack/react-query'
import { checkout } from 'httpApi/apiRequest'

const OrderPlace = () => {
    const navigation = useNavigation()

    const { data } = useQuery({
        queryKey: ["checkout"],
        queryFn: async () => (await checkout())?.data,
    })

    return (
        <ScrollView>
            <BgCard sx={{
                marginTop: 24,

            }}>
                <Box isRow justify='space-between'>
                    <Box>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                        </TouchableOpacity>
                    </Box>
                    <Typography variant='h3' align='center' font='bold' color='black' text='Checkout' sx={{ flex: 1, marginRight: 24 }} />
                </Box>
                <LineSepreter height={1} sx={{ marginTop: 16 }} />

                <Box isRow items='flex-start' sx={{ marginTop: 12, gap: 12 }} >
                    <Box>
                        <Image width={24} height={24} style={{ marginLeft: "auto" }} source={require("assets/images/royal-blue-door.png")} />
                    </Box>
                    <Box>
                        <Typography variant='h4' font='bold'>Royal Blue - Sample </Typography>
                        <Box isRow sx={{ marginTop: 8, }}>
                            <Typography variant='h6' font='bold' >Door Type: </Typography>
                            <Typography variant='h6'>Fulldoor</Typography>
                        </Box>
                        <Box isRow sx={{ marginTop: 8, }}>
                            <Typography variant='h6' font='bold'>Door Thickness: </Typography>
                            <Typography variant='h6'>3/4"</Typography>
                        </Box>
                        <Box isRow sx={{ marginTop: 8, gap: 8, }}>
                            <Box isRow justify='flex-start' sx={{
                                borderWidth: 1,
                                borderColor: Colors.neutral,
                                borderRadius: 4, paddingHorizontal: 4
                            }}>
                                <Typography variant='h6'>01</Typography>
                                <IconImage width={24} height={24} sx={{ marginLeft: "auto" }} src={require("assets/icons/chevron-down-icon.png")} />
                            </Box>
                            <IconImage width={24} height={24} color='primary' src={require("assets/icons/edit-icon.png")} />
                        </Box>
                    </Box>
                    <Box sx={{ marginLeft: "auto" }}>
                        <Typography variant='h4' font='bold' color='textPrimary'>$699.00</Typography>
                    </Box>
                </Box>
            </BgCard>

            <BgCard sx={{
                marginTop: 16,
            }}>
                <CollapsibleViewPlusMines isOpen={true} height={124} textVarian='h3' title='Shipping Method'>

                    <LineSepreter height={1} sx={{ marginTop: 4 }} />

                    <Box isRow justify='space-between'>
                        <Box isRow sx={{ gap: 8 }}>
                            <IconImage width={20} height={20} color='primary' src={require("assets/icons/location-mark-icon.png")} />
                            <Typography variant='h6' font='bold' >Delivery Order</Typography>
                        </Box>
                        <TouchableOpacity onPress={() => navigation.navigate("shipping-address" as never)}>
                            <IconImage width={20} height={20} color='primary' src={require("assets/icons/edit-icon.png")} />
                        </TouchableOpacity>
                    </Box>
                    <Typography sx={{ marginTop: 8 }} variant='h6'>28500 Overseas Hwy, torch Key, FL 33042, United States</Typography>
                    <Box isRow justify='space-between' sx={{ marginTop: 16 }}>
                        <Box isRow sx={{ gap: 8 }}>
                            <IconImage width={20} height={20} color='primary' src={require("assets/icons/shipping-truck-icon.png")} />
                            <Typography variant='h6' font='bold' >Delivery Method</Typography>
                        </Box>
                        <TouchableOpacity onPress={() => navigation.navigate("shipping-method" as never)}>
                            <IconImage width={20} height={20} color='primary' src={require("assets/icons/edit-icon.png")} />
                        </TouchableOpacity>
                    </Box>
                    <Typography sx={{ marginTop: 8 }} variant='h6'>Online</Typography>
                </CollapsibleViewPlusMines>
            </BgCard>

            <BgCard sx={{
                marginTop: 16,

            }}>
                <CollapsibleViewPlusMines isOpen={true} height={150} textVarian='h3' title='Payment'>

                    <LineSepreter height={1} sx={{ marginTop: 4 }} />

                    <Box isRow justify='space-between'>
                        <Box isRow sx={{ gap: 8 }}>
                            <IconImage width={20} height={20} color='primary' src={require("assets/icons/location-mark-icon.png")} />
                            <Typography variant='h6' font='bold' >Payment Method</Typography>
                        </Box>
                        <TouchableOpacity onPress={() => navigation.navigate("payment-info" as never)}>
                            <IconImage width={20} height={20} color='primary' src={require("assets/icons/edit-icon.png")} />
                        </TouchableOpacity>
                    </Box>
                    <Typography sx={{ marginTop: 8 }} variant='h6'>Master Card Ending XXX2788</Typography>
                    <Box isRow justify='space-between' sx={{ marginTop: 16 }}>
                        <Box isRow sx={{ gap: 8 }}>
                            <IconImage width={20} height={20} color='primary' src={require("assets/icons/coupon.png")} />
                            <Typography variant='h6' font='bold' >Added Coupon</Typography>
                        </Box>
                    </Box>
                    <Typography sx={{
                        marginTop: 8,
                        borderWidth: 1,
                        borderColor: Colors.neutral,
                        borderRadius: 4, padding: 8
                    }} variant='h6'>1564614654eee</Typography>
                </CollapsibleViewPlusMines>
            </BgCard>

            <BgCard sx={{
                marginTop: 16,
                borderBottomLeftRadius: 0,
                borderBottomRightRadius: 0,
                padding: 16
            }}>
                <Box isRow justify='space-between' sx={{ marginTop: 4 }} >
                    <Typography variant='h5' color='black' font='bold'>Subtotal</Typography>
                    <Typography variant='h5' color='black' font='bold' >$999.00</Typography>
                </Box>
                <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                    <Typography variant='h5' color='black' font='bold'>Coupon</Typography>
                    <Typography variant='h5' color='black' font='bold' >- $300</Typography>
                </Box>

                <LineSepreter height={1} sx={{ marginTop: 16, }} />
                <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                    <Typography variant='h3' color='black' font='bold'>Total</Typography>
                    <Typography variant='h3' color='black' font='bold' >$699</Typography>
                </Box>

                <PrimaryBtn label='Place Order' handlePress={() => navigation.navigate("order-success" as never)} sx={{ marginVertical: 24 }} />

            </BgCard>
        </ScrollView>
    )
}

export default OrderPlace

const styles = StyleSheet.create({})