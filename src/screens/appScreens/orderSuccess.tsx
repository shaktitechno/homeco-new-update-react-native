import { Image, ScrollView, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import BgCard from 'components/card/bgCard'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import Typography from 'components/typography/typography'
import Box from 'components/box/box'
import PrimaryBtn from 'components/button/primaryBtn'
import SecondryBtn from 'components/button/secondryBtn'
import { StackActions, useNavigation, useRoute } from '@react-navigation/native'
import { CommonActions } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query'
import FontAwesome from 'react-native-vector-icons/dist/FontAwesome';

const OrderSuccess = () => {
    const navigation = useNavigation()
    const queryClient = useQueryClient()
    const route = useRoute();
    console.log("orderRoute", route)
    // useEffect(() => {
    //     const unsubscribe = navigation.addListener('focus', () => {
    //         // queryClient.invalidateQueries({ queryKey: ['myCart'] })
    //         queryClient.setQueryData(["myCart"],
    //             (prevUsers: [] | undefined) => (
    //                 {
    //                     ...prevUsers,  
    //                     items: [],
    //                     cart_total: 0
    //                 })

    //         )
    //     });
    //     return unsubscribe;

    // }, [])

    // const navigateScreen = () => {
    //     navigation.dispatch((state) => {
    //         // Remove all the screens after `Profile`
    //         const index = state.routes.findIndex((r) => r.name === 'product-sample');
    //         const routes = state.routes.slice(0, index + 1);

    //         return CommonActions.reset({
    //           ...state,
    //           routes,
    //           index: routes.length - 1,
    //         });
    //       });
    // }

    return (
        <BgCard sx={{
            marginTop: 24,
            height: "100%",
        }}>
            <ScrollView>
                <Box sx={{
                    padding: 32,
                    justifyContent: "center",
                    alignItems: "center",
                }}>

                    <IconImage width={56} height={56} color='primary' src={require("assets/icons/check-icon2.png")} />
                    <Typography variant='h1' sx={{ marginTop: 16 }} font='bold' >Your Order Has been Placed</Typography>

                    {/* <Box sx={{ padding: 16, borderColor: Colors.neutral, borderWidth: 1, borderRadius: 6, flex: 1, marginTop: 32 }}>
                        <Typography variant='h6' color='textNeutral'>NO.5554656rge1</Typography>

                        <Box isRow sx={{ gap: 16, marginTop: 8 }} items='flex-start'>
                            <Box>
                                <Image source={require("assets/images/royal-blue-door.png")} />
                            </Box>
                            <Box>
                                <Typography variant='h4' font='bold'>Royal blue - Sample </Typography>
                                <Typography variant='span' sx={{ marginTop: 8 }}>kitchen cabinets</Typography>
                                <Typography variant='h4' sx={{ marginTop: 8 }} color='primary' font='bold'>$999.00</Typography>
                                <Typography variant='h4' color='textPrimary' sx={{ marginTop: 8 }}>x 1</Typography>
                            </Box>
                        </Box>
                        <PrimaryBtn sx={{ marginTop: 12 }} handlePress={() => navigation.navigate({ name: "order-detail", params: { id: route?.params?.orderId } } as never)} label='Order Details' />
                    </Box> */}
                </Box>
                <PrimaryBtn sx={{ marginTop: 12 }} handlePress={() => {
                    navigation.dispatch(StackActions.popToTop());
                    navigation.navigate('Account' as never)
                    setTimeout(() => {
                        navigation.dispatch(
                            CommonActions.navigate('order-detail', { id: route?.params?.orderId })
                        );
                    }, 1)

                    // navigation.navigate('Account', { 
                    //     screen: "order-detail", params: { id: route?.params?.orderId }
                    //  } as never)
                    // navigation.navigate("Account",{
                    //      name: "order-detail", params: { id: route?.params?.orderId } 
                    //     } as never)
                }} label='Order Details' />
                <SecondryBtn handlePress={() => {
                    navigation.dispatch(StackActions.popToTop());

                    navigation.navigate('Products', {
                        screen: "product-sample"
                    } as never)
                    //   navigation.dispatch({
                    //     ...CommonActions.navigate('Products'),
                    //     source: 'my-cart',
                    //     // target: 'product-sample',
                    //   });

                    // navigation.navigate('Products', {
                    //      screen: "product-sample",
                    //      initial: true
                    //     })}
                }}
                    sx={{ marginTop: 16 }}>
                    <Box isRow justify='center'>
                        {/* <Typography variant='h4' align='center' font='bold'>Continue Shopping </Typography>
                        <IconImage width={22} height={22} sx={{ marginTop: 4 }} src={require("assets/icons/contineu-shopping.png")} /> */}
                        <FontAwesome name={"cart-plus"} size={22} color={"#E74521"}/>
                        <Typography variant='h4' font='bold'color='textPrimary'> Continue Shopping </Typography>
                    </Box>
                </SecondryBtn>

            </ScrollView>
        </BgCard>

    )
}

export default OrderSuccess

const styles = StyleSheet.create({})