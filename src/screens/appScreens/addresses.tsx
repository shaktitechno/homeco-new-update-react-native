import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect } from 'react'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import Typography from 'components/typography/typography'
import LineSepreter from 'components/sepreter/lineSepreter'
import { useNavigation } from '@react-navigation/native'
import { address } from 'httpApi/apiRequest'
import { useQuery } from '@tanstack/react-query'
import Loader from 'sections/loader'
import { StateValue } from 'utils/stateUtil'

const Addresses = () => {
    const navigation = useNavigation()

    const { data, isLoading, refetch } = useQuery({
        queryKey: ["address",],
        queryFn: async () => (await address())?.data,
    })

    // console.log("address", data)
    const addressData = data?.data?.billing_shipping

    if (isLoading) {
        return (<Loader />)
    }

    console.log("----addressData----",addressData)
    return (
        <ScrollView>
            <BgCard sx={{
                marginTop: 24,
            }}>

                <Box isRow justify='space-between' >
                    <Box>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                        </TouchableOpacity>
                    </Box>
                    <Typography variant='h3' align='center' color='black' text='Addresses' sx={{ flex: 1, marginRight: 24 }} />

                </Box>
                <LineSepreter height={1} sx={{ marginTop: 16 }} />
                <Typography variant='h5' font='regular' sx={{ marginTop: 12 }}>
                    The following addresses will be used on the Proceed to checkout page by default.
                </Typography>

            </BgCard>

            <BgCard sx={{
                marginTop: 16,
            }}>
                <Box isRow>
                    <Typography variant='h3' font='bold'>Billing Address</Typography>
                    <TouchableOpacity style={{ marginLeft: "auto" }} onPress={() => navigation.navigate("billing-address-edit" as never)}>
                        <Typography variant='h6' color='textPrimary' >Edit</Typography>
                    </TouchableOpacity>
                </Box>
                <LineSepreter height={1} sx={{ marginTop: 12 }} />

                <Box>
                    <Box isRow sx={{ marginTop: 12, gap: 6, flexWrap: "wrap" }}>
                        <Typography variant='h6'>{addressData?.billing?.first_name}</Typography>
                        <Typography variant='h6'>{addressData?.billing?.last_name}{addressData?.billing?.phone ? "," : ""}</Typography>
                        <Typography variant='h6'>{addressData?.billing?.phone}{addressData?.billing?.email ? "," : ""}</Typography>
                        <Typography variant='h6'>{addressData?.billing?.email}{addressData?.billing?.company ? "," : ""}</Typography>
                        <Typography variant='h6'>{addressData?.billing?.company}</Typography>
                    </Box>

                    <Box isRow sx={{ marginTop: 12, gap: 6, flexWrap: "wrap" }}>
                        <Typography variant='h6'>{addressData?.billing?.postcode}{addressData?.billing?.address_1 ? "," : ""}</Typography>
                        <Typography variant='h6'>{addressData?.billing?.address_1}{addressData?.billing?.city ? "," : ""}</Typography>
                        <Typography variant='h6'>{addressData?.billing?.city}{StateValue(addressData?.billing?.state) ? "," : ""}</Typography>
                        <Typography variant='h6'>{StateValue(addressData?.billing?.state)}{addressData?.billing?.country ? "," : ""}</Typography>
                        <Typography variant='h6'>{addressData?.billing?.country}</Typography>
                    </Box>
                </Box>

            </BgCard>

            <BgCard sx={{
                marginTop: 16,
            }}>
                <Box isRow >
                    <Typography variant='h3' font='bold'>Shipping Address</Typography>
                    <TouchableOpacity style={{ marginLeft: "auto" }} onPress={() => navigation.navigate("shipping-address" as never)}>
                        <Typography variant='h6' color='textPrimary'>{addressData?.shipping?.first_name ? "Edit" : "Add"}</Typography>
                    </TouchableOpacity>
                </Box>
                <LineSepreter height={1} sx={{ marginTop: 12 }} />

                {
                    addressData?.shipping?.first_name
                        ? <Box>
                            <Box isRow sx={{ marginTop: 12, gap: 6, flexWrap: "wrap" }}>
                                <Typography variant='h6' >{addressData?.shipping?.first_name}</Typography>
                                <Typography variant='h6' >{addressData?.shipping?.last_name}{addressData?.shipping?.company ? "," : ""}</Typography>
                                <Typography variant='h6' >{addressData?.shipping?.company}</Typography>
                            </Box>

                            <Box isRow sx={{ marginTop: 12, gap: 6, flexWrap: "wrap" }}>
                                <Typography variant='h6' >{addressData?.shipping?.address_1},</Typography>
                                <Typography variant='h6' >{addressData?.shipping?.city},</Typography>
                                <Typography variant='h6' >{addressData?.shipping?.postcode},</Typography>
                                <Typography variant='h6' >{StateValue(addressData?.shipping?.state)},</Typography>
                                <Typography variant='h6' >{addressData?.shipping?.country}</Typography>
                            </Box>
                        </Box>
                        : <Box>
                            <Typography variant='h5' sx={{ marginTop: 12 }}>You have not set up this type of address yet.</Typography>
                        </Box>
                }



            </BgCard>
        </ScrollView>
    )
}

export default Addresses

const styles = StyleSheet.create({})