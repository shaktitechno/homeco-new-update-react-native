import { ActivityIndicator, FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import BgCard from 'components/card/bgCard'
import Typography from 'components/typography/typography'
import Box from 'components/box/box'
import LineSepreter from 'components/sepreter/lineSepreter'
import IconImage from 'components/iconImage/iconImage'
import PrimaryBtn from 'components/button/primaryBtn'
import { useMutation } from '@tanstack/react-query'
import { removeCoupon } from 'httpApi/apiRequest'
import { FC, ReactNode, useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getCart } from 'httpApi/apiRequest'
import Loader from './loader'
import CollapsibleView from 'components/collapseView/collapsView'
import Toast from 'react-native-simple-toast';
import { useNavigation } from '@react-navigation/native'
import Colors from 'constants/colors'
import useCartList from 'httpApi/hooks/useCartListing'


interface ICardField {
    addHeight?: number

}

const CartSummary: FC<ICardField> = ({ addHeight = 0 }) => {
    const [selectedCouponCode, setSelectedCouponCode] = useState('')

    // const { data, refetch, isLoading, isFetching } = useQuery({
    //     queryKey: ["myCart",],
    //     queryFn: () => getCart().then(d => d.data.data)

    // })
    const { data, refetch, isLoading, isFetching } = useCartList()
    const cartData = data
    // console.log("cartSummaryData_________________", cartData)




    const { data: couponRemoveData, mutate: removeCopon, isPending: couponRemovePending } = useMutation({
        mutationFn: (couponCode) => removeCoupon({
            coupon: couponCode
        }).then(d => d.data),
        onSuccess: (data) => {
            Toast.show(data?.message, Toast.LONG);
            refetch()
        }

    })

    //", JSON.stringify(data, null, 2))

    // console.log("cartDatalength", cartData?.items?.length)

    if (isLoading) {
        return (<Loader />)
    }

    return (

        <CollapsibleView
            // height={296} 
            // height={((cartData?.items?.length ?? 0) * 136 * 1.02) + 160}
            // height={146 + (cartData?.items?.length * 92) + addHeight}
            // height={(cartData["quotation-discount"] ? 165 : 146) + (cartData?.items?.length * 92) + (cartData?.coupons?.length ?? 0) * 24}
            height={(cartData["quotation-discount"] ? 190 : 168) + (cartData?.items?.length * 92) + (cartData?.coupons?.length ?? 0) * 24}
            // height={165 + (cartData?.items?.length * 92) + (cartData?.coupons?.length ?? 0) * 24}
            // height={((cartData?.items?.length ?? 0) * 226 -  94*2)}
            textVarian='h3'
            title='Cart Summary'
            sx={{ flex: 1 }}
        >
            <Box>
                <Box sx={{ height: cartData?.items?.length * 92 }}>
                    <FlatList
                        style={{ flex: 1, flexGrow: 1, }}
                        nestedScrollEnabled={true}
                        // contentContainerStyle={{flex:1}}
                        contentContainerStyle={{
                            flexGrow: 1,
                        }}
                        data={cartData?.items}
                        renderItem={({ item }) => (
                            <Box key={item?.cart_key}>
                                <LineSepreter height={1} />
                                <Box isRow justify='space-between' sx={{ marginTop: 4 }}>
                                    <Box isRow justify='space-evenly'>
                                        <Typography variant='h5' font='regular'>{item?.name} - {item?.product_type}</Typography>
                                        {/* <Typography variant='h5' color='textPrimary'> × {item?.quantity}</Typography> */}
                                    </Box>
                                    <Typography variant='h5' font='bold' color='textPrimary'>${(Number(item?.quantity) * Number(item?.price)).toFixed(2)}</Typography>
                                </Box>
                                {
                                    item?.variation_id
                                        ?
                                            <>
                                                <Typography variant='h6' font='bold' sx={{ marginTop: 8 }}>{item?.sku} -- {item?.dimensions}</Typography>
                                                <Box isRow key={item?.key} sx={{ marginTop: 8 }}>
                                                <Typography variant='h5' color='textPrimary'> {item?.price}</Typography>
                                                <Typography variant='h5' color='textPrimary'> × {item?.quantity}</Typography>
                                                </Box>
                                            </>
                                            
                                        : <Box>
                                            <Box isRow sx={{ marginTop: 8 }}>
                                                <Typography variant='h5' font='bold'>Door Type: </Typography>
                                                <Typography variant='h5' font='regular'>{item?.door_type}</Typography>
                                            </Box>
                                            <Box isRow sx={{ marginTop: 8 }}>
                                                <Typography variant='h5' font='bold'>Shipping: </Typography>
                                                <Typography variant='h5' font='regular' >{item?.shipping}</Typography>
                                            </Box>
                                            <Box isRow key={item?.key} sx={{ marginTop: 8,  marginBottom: 8}}>
                                                <Typography variant='h5' color='textPrimary'> {item?.price}</Typography>
                                                <Typography variant='h5' color='textPrimary'> × {item?.quantity}</Typography>
                                            </Box>
                                        </Box>
                                }
                                {/* <Box isRow sx={{ marginTop: 8 }}>
                                    <Typography variant='h5' font='bold' >Project Name: </Typography>
                                    <Typography variant='h5' font='regular' >{cart?.name}</Typography>
                                </Box>
                                <Box isRow sx={{ marginTop: 8 }}>
                                    <Typography variant='h6' font='regular' >Line:</Typography>
                                    <Typography variant='h6' font='regular' >#{cart?.sku}</Typography>
                                </Box> */}
                            </Box>

                        )}
                    />
                </Box>

                <Box sx={{ height: 124 }}>
                    <LineSepreter height={1} />

                    <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                        <Typography variant='h5'>Sub Total</Typography>
                        <Typography variant='h5' >${Number(cartData?.items?.reduce((acc, item) => (acc + Number(item?.quantity * item?.price)), 0)).toFixed(2)}</Typography>
                    </Box>
                    {
                        cartData?.discount
                            ? <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                                <Typography variant='h5'>Discount</Typography>
                                <Typography variant='h5' >- ${cartData?.discount ? cartData?.discount : "00.00"}</Typography>
                            </Box>
                            : null
                    }

                    {cartData["quotation-discount"] ? <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                        <Typography variant='h6' >Quotation Discount</Typography>
                        <Typography variant='h6' >-${Number(cartData["quotation-discount"] ?? "$0")?.toString()?.substring(1)}</Typography>
                    </Box> : null}
                    {cartData?.coupons && cartData?.coupons.length ? cartData.coupons?.map((coupon, ind) =>
                        <Box isRow key={ind} justify='space-between' sx={{ marginTop: 8 }}>
                            <Typography variant='h6' >Coupon : {coupon.code} </Typography>
                            <Box isRow sx={{ gap: 8 }}>
                                <Typography variant='h6' >${coupon.amount}</Typography>
                                <TouchableOpacity onPress={() => {
                                    removeCopon(coupon.code)
                                    setSelectedCouponCode(coupon.code)
                                }}>
                                    {
                                        selectedCouponCode == coupon.code && (couponRemovePending || isFetching)
                                            ? <ActivityIndicator size="small" color={Colors.primary} />
                                            : <Typography variant='h6'>[Remove]</Typography>
                                    }

                                </TouchableOpacity>
                            </Box>
                        </Box>) : null}
                    <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                        <Typography variant='h5' >Shipping</Typography>
                        <Typography variant='h5' >{cartData?.shipping == "0.00" ? "Free" : `$${cartData?.shipping}`}</Typography>
                    </Box>
                    <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                        <Box isRow>
                            <Typography variant='h5' >Sales Tax </Typography>
                            <Typography variant='span' color='textNeutral'>(Sales tax is applicable for State)</Typography>
                        </Box>
                        {
                            isFetching
                                ? <ActivityIndicator size="small" color={Colors.primary} />
                                : <Typography variant='h5' >${cartData?.sale_tax ?? "00"}</Typography>
                        }
                        {/* <Typography variant='h5' >${cartData?.sale_tax ?? "00"}</Typography> */}
                    </Box>
                    <LineSepreter height={1} sx={{ marginTop: 16, }} />
                    <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                        <Typography variant='h4' font='bold'>Total</Typography>
                        <Typography variant='h4' font='bold'>${cartData?.cart_total}</Typography>
                    </Box>
                </Box>
            </Box>

        </CollapsibleView>
    )
}

export default CartSummary