import { ScrollView, StyleSheet, Text, View } from 'react-native'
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

const ShippinOverview = () => {
    return (
        <ScrollView>
            <BgCard sx={{
                marginTop: 24,
                padding: 0
            }}>
                <View style={{ marginTop: 26 }}>

                    <Box isRow justify='space-between' sx={{ paddingHorizontal: 16 }}>
                        <Box sx={{ flex: 1 }}>
                            <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/cross-icon.png")} />
                        </Box>
                        <Typography variant='h3' color='black' text='Billing Address' sx={{ flex: 1, marginLeft: -24 }} />
                    </Box>
                    <LineSepreter height={1} sx={{ marginTop: 16 }} />

                    <Box isRow justify='center' sx={{ backgroundColor: Colors.primary, padding: 4, gap: 4, marginTop: 16 }}>
                        <IconImage sx={{ tintColor: Colors.white, }} width={15} height={15} src={require("assets/icons/check-icon.png")} />
                        <Typography variant='span' color='white'>
                            Have a coupon? Click here to enter your code
                        </Typography>
                    </Box>
                </View>
            </BgCard>

            <BgCard sx={{
                marginTop: 24,
                padding: 0
            }}>
                <Typography variant='h6'>If you have a coupon code, please apply it below.</Typography>

                <InputField
                    label='Password'
                    placeholder='Pass'
                    isRequired
                />
            </BgCard>

            <BgCard sx={{
                marginTop: 24,
                padding: 0
            }}>
                <Box isRow sx={{ marginTop: 16, }}>
                    <Typography variant='h3'>Shipping Method</Typography>
                    <IconImage width={24} height={24} sx={{ marginLeft: "auto" }} src={require("assets/icons/chevron-down-icon.png")} />
                </Box>

                <LineSepreter height={1} sx={{ marginTop: 16 }} />

                <Box sx={{ flexWrap: "wrap" }}>
                    <InputCheckBox label='ship to billing address' />
                    <InputCheckBox label='ship to a different address' />
                    <InputCheckBox label='Is this a drop ship?' />
                </Box>
            </BgCard>

            <BgCard sx={{
                marginTop: 24,
                padding: 0
            }}>
                <Box isRow sx={{ marginTop: 16, }}>
                    <Typography variant='h3'>Cart Summary</Typography>
                    <IconImage width={24} height={24} sx={{ marginLeft: "auto" }} src={require("assets/icons/chevron-right-icon.png")} />
                </Box>

                <BgCard sx={{
                    marginTop: 24,
                    padding: 16
                }}>
                    <Typography align='center' variant='h3'>Cart Summary</Typography>
                    <Box isRow justify='space-between' sx={{ marginTop: 24 }}>
                        <Box isRow justify='space-evenly'>
                            <Typography variant='h6'>Royal Blue - Sample</Typography>
                            <Typography variant='h5' color='textPrimary'>× 1</Typography>
                        </Box>

                        <Typography variant='h6' color='textPrimary'>$32</Typography>
                    </Box>
                    <Box isRow sx={{ marginTop: 16 }}>
                        <Typography variant='h6' font='bold'>Door Type:</Typography>
                        <Typography variant='h6'>fulldoor</Typography>
                    </Box>
                    <Box isRow sx={{ marginTop: 16 }}>
                        <Typography variant='h6' font='bold'>Door Type:</Typography>
                        <Typography variant='h6'>fulldoor</Typography>
                    </Box>
                    <Box isRow sx={{ marginTop: 16 }}>
                        <Typography variant='h6' font='bold'>Door Type:</Typography>
                        <Typography variant='h6'>fulldoor</Typography>
                    </Box>
                    <Box isRow sx={{ marginTop: 16 }}>
                        <Typography variant='span'>Line:</Typography>
                        <Typography variant='span'>#RB</Typography>
                    </Box>

                    <LineSepreter height={1} sx={{ marginTop: 16, }} />
                    <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                        <Typography variant='h6' font='bold'>Discount</Typography>
                        <Typography variant='h6'>- $12.80</Typography>
                    </Box>
                    <Typography variant='h6' sx={{ marginTop: 8, }} font='bold'>Shipping</Typography>

                    <LineSepreter height={1} sx={{ marginTop: 32, }} />
                    <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                        <Typography variant='h6' font='bold'>Total</Typography>
                        <Typography variant='h6'>- $12.80</Typography>
                    </Box>

                    <PrimaryBtn sx={{ marginTop: 16 }}>
                        <Box isRow justify='center'>
                            <IconImage color='white'
                                width={20} height={20}
                                src={require("assets/icons/shop.png")} />
                            <Typography variant='h4' color='textTertiary'> Finalize Order</Typography>
                        </Box>
                    </PrimaryBtn>

                    <Typography variant='h6' sx={{ marginTop: 16 }}>Have questions before you check out ? We are here to help.</Typography>
                    <Typography variant='h6' sx={{ marginTop: 16 }} align='center'>CUSTOMER SERVICE</Typography>
                    <Typography variant='h6' font='bold' sx={{ marginTop: 16 }} align='center'>888.547.5573</Typography>

                </BgCard>
            </BgCard>
            <PrimaryBtn label='Next Step' />
        </ScrollView>
    )
}

export default ShippinOverview

const styles = StyleSheet.create({})