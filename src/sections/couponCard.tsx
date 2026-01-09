import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import InputField from 'components/input/inputField'
import LineSepreter from 'components/sepreter/lineSepreter'
import Typography from 'components/typography/typography'
import Colors from 'constants/colors'
import { useNavigation } from '@react-navigation/native'
import { applyCoupon, removeCoupon } from 'httpApi/apiRequest'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import Toast from 'react-native-simple-toast';

const CouponCard = ({ title = '' }) => {
    const navigation = useNavigation()
    const queryClient = useQueryClient()
    const [couponCode, setCouponCode] = useState('')
    const [couponStatus, setCouponStaus] = useState('')
    const inputRef = useRef(null);
    // console.log("couponCode", couponCode)


    const { data, mutate: couponApply, isPending: couponApplyPending } = useMutation({
        mutationFn: () => applyCoupon({
            coupon: couponCode
        }).then(d => d.data),
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['myCart'] })

            // console.log("data?.data?.message", JSON.stringify(data?.message, null, 2))
            Toast.show(data?.message, Toast.LONG);
            if (data?.success) {
                setCouponStaus('appiled')
            } else {
                if(couponStatus != "appiled"){
                    setCouponStaus("invalid")
                }
            }
        }
    })
    const { data: couponRemoveData, mutate: removeCopon, isPending: couponRemovePending } = useMutation({
        mutationFn: () => removeCoupon({
            coupon: couponCode
        }).then(d => d.data),
        onSuccess: (data) => {
            // console.log("data?.data?.message", JSON.stringify(data, null, 2))

            Toast.show(data?.message, Toast.LONG);
            if (data.success) {
                setCouponStaus("")
            } else {
                // setCouponStaus("")
            }
        }

    })
    // console.log("data", data)

    return (
        <Box>
            <BgCard sx={{
                marginTop: 16,
                padding: 0,
                borderBottomLeftRadius: 0,
                borderBottomRightRadius: 0
            }}>
                <Box sx={{ padding: 16 }}>

                    <Box isRow justify='space-between'>
                        <Box>
                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                {/* <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/cross-icon.png")} /> */}
                                <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                            </TouchableOpacity>
                        </Box>
                        <Typography variant='h3' align='center' color='black' text={title} sx={{ flex: 1, marginRight: 24 }} />
                    </Box>
                    <LineSepreter height={1} sx={{ marginTop: 16 }} />
                </Box>
            </BgCard>
            <TouchableOpacity onPress={() => (inputRef?.current?.focus())}>
                <Box isRow justify='center' sx={{ backgroundColor: Colors.primary, padding: 4, gap: 4 }}>
                    <IconImage color='textTertiary' width={20} height={20} src={require("assets/icons/coupon.png")} />
                    <Typography variant='span' color='white'>
                        Have a coupon? Click here to enter your code
                    </Typography>
                </Box>
            </TouchableOpacity>

            <BgCard sx={{
                marginTop: 16,
            }}>
                <Typography variant='h6'>If you have a coupon code, please apply it below.</Typography>
                <InputField
                    inputRef={inputRef}
                    handleChange={(e) => setCouponCode(e)}
                    placeholder='Enter Coupon Code'
                    rightChild={
                        <TouchableOpacity disabled={couponCode?.length < 3} onPress={() => couponApply()}>
                            {(couponApplyPending)
                                ? <ActivityIndicator size="small" color={Colors.primary} />
                                : <Typography variant='h6' color={couponCode?.length >= 3 ? 'primary' : 'textNeutral'} font='regular'>
                                    Apply
                                </Typography>
                            }
                        </TouchableOpacity>
                    }
                    inputSx={{ borderColor: (couponStatus == "invalid") ? Colors.textError : (couponStatus == "applied") ? Colors.textSuccess : Colors.inputBorderPrimary }}
                />
              
            </BgCard>
        </Box>
    )
}

export default CouponCard

const styles = StyleSheet.create({})