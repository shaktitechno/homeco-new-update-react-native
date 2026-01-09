import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Typography from 'components/typography/typography'
import { useNavigation, useRoute } from '@react-navigation/native'
import Colors from 'constants/colors'
import PrimaryBtn from 'components/button/primaryBtn'
import LineSepreter from 'components/sepreter/lineSepreter'
import { useQuery } from '@tanstack/react-query'
import { orderDetail } from 'httpApi/apiRequest'
import Loader from 'sections/loader'
import { monthDateYearFormate } from 'utils/dateUtil'
import { StateValue } from 'utils/stateUtil'

const OrderDetail = () => {
    const navigation = useNavigation()
    const route = useRoute();


    const { data, refetch, isLoading } = useQuery({
        queryKey: ["orderDetail", route?.params?.id],
        queryFn: async () => (await orderDetail({ 'id': route?.params?.id }))?.data,
    })

    const orderDetailData = data?.data?.order
    let firstAmount, secondAmount;
    // Check if the total contains two amounts (split by space)
    if (orderDetailData?.total.includes(" ")) {
      const amounts = orderDetailData?.total.split(" ");
      firstAmount = amounts[0];  // First amount
      secondAmount = amounts[1]; // Second amount
    } else {
      firstAmount = orderDetailData?.total; // Single amount
      secondAmount = ''; // No second amount
    }

    console.log("orderDetail", JSON.stringify(orderDetailData))

    if (isLoading) {
        return (<Loader />)
    }

    const totalFormat = (total:any) =>{
        console.log("--total--",total)
        const match = total.match(/^\d+(\.\d+)?/);
        const extractedNumber = match ? match[0] : null;
        return extractedNumber
    }
    return (
        <ScrollView>
            <BgCard sx={{
                marginTop: 24,
                borderBottomLeftRadius: 0,
                borderBottomRightRadius: 0,
            }}>
                <Box isRow justify='space-between'>
                    <Box>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                        </TouchableOpacity>
                    </Box>
                    <Typography variant='h3' align='center' color='black' font='bold' text="Order Detail" sx={{ flex: 1, marginRight: 24 }} />
                </Box>

                <Box isRow justify='center' sx={{ marginTop: 16, flexWrap: "wrap" }}>
                    <Typography variant='h4'>Order</Typography>
                    <Typography variant='h4' font='bold' color='black'> #{orderDetailData?.order_id} </Typography>
                    <Typography variant='h4'>was placed on</Typography>
                    <Typography variant='h4' font='bold' color='black'> {monthDateYearFormate(orderDetailData?.order_date)} </Typography>
                    <Typography variant='h4'> and is currently</Typography>
                    <Typography variant='h4' font='bold' color="black"> {orderDetailData?.status}.</Typography>
                </Box>

                <Box sx={{ marginTop: 16 }}>

                    <Box sx={{ backgroundColor: Colors.white, padding: 8, borderRadius: 3, }} >

                        <LineSepreter height={1} />
                        <Box isRow justify='space-between' sx={{ marginTop: 2 }} >
                            <Typography variant='h4' font='bold'>Product</Typography>
                            <Typography variant='h4' font='bold'>Total</Typography>
                        </Box>
                        <LineSepreter height={1} sx={{ marginTop: 8 }} />

                        {
                            orderDetailData?.products?.map((product) => (
                                <Box key={product?.name}>
                                    <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                                        <Box isRow justify='space-evenly'>
                                            <Typography variant='h5' font='regular'>{product?.name}</Typography>
                                            {/* <Typography variant='h5' color='textPrimary'> × {product?.qty}</Typography> */}
                                            
                                        </Box>
                                        <Typography variant='h5' font='bold' color='textPrimary'>${product?.total}</Typography>
                                    </Box>
                                    <Box isRow sx={{ marginTop: 8 }}>
                                        <Typography variant='h6' font='regular' >Line:</Typography>
                                        <Typography variant='h6' font='regular' >#{product?.sku}</Typography>
                                    </Box>
                                    {
                                        orderDetailData?.dimension

                                            ? <Box sx={{ marginTop: 8 }}>
                                                <Typography variant='h5' font='regular'>{orderDetailData?.dimension}</Typography>
                                            </Box>
                                            : <Box>
                                                {
                                                    product?.meta?.map((meta) => (<>
                                                        <Box isRow key={meta?.key} sx={{ marginTop: 8 }}>
                                                            <Typography variant='h5' font='bold'>{meta?.key}: </Typography>
                                                            <Typography variant='h5' font='regular'>{meta?.value}</Typography>
                                                        </Box>
                                                        
                                                        </>
                                                    ))
                                                }
                                            </Box>
                                }

                                    <Box isRow key={product?.key} sx={{ marginTop: 8 }}>
                                        <Typography variant='h5' color='textPrimary'> {product?.total/product?.qty}</Typography>
                                        <Typography variant='h5' color='textPrimary'> × {product?.qty}</Typography>
                                    </Box>
                                            
                                    <LineSepreter height={1} sx={{ marginTop: 16 }} />
                                </Box>
                            ))

                        }

                        {
                            orderDetailData?.coupons_used
                                ? <Box isRow justify='space-between' items='flex-start' sx={{ marginTop: 16, }} >
                                    <Typography variant='h5' font='bold' sx={{ flex: 1 }}>Coupons Used</Typography>
                                    <Typography variant='h5' font='bold' color='textNeutral' sx={{ flex: 1, textAlign: "right" }}> {orderDetailData?.coupons_used.join(", ") ?? "No Used"} </Typography>
                                </Box>
                                : ""
                        }

                        <Box isRow justify='space-between' sx={{ marginTop: orderDetailData?.coupons_used ? 8 : 16 }} >
                            <Typography variant='h4' font='bold'>Subtotal</Typography>
                            <Typography variant='h4' font='bold' >${orderDetailData?.subtotal ?? "00.00"} </Typography>
                        </Box>
                        {orderDetailData?.order_rewards ? 
                        <>
                        <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                            <Typography variant='h4' font='bold'>Order Rewards</Typography>
                            <Typography variant='h4' font='bold'>- ${orderDetailData?.order_rewards ?? "00.00"} </Typography>
                        </Box>
                        </> 
                        : null}

                        {
                            orderDetailData?.quotation_discount
                                ? <Box isRow justify='space-between' items='flex-start' sx={{ marginTop: 8, }} >
                                    <Typography variant='h4' font='bold' sx={{ flex: 1 }}>Quotation Discount</Typography>
                                    <Typography variant='h4' font='bold' sx={{ flex: 1, textAlign: "right" }}>-${(orderDetailData?.quotation_discount ?? 0)?.toString()?.substring(1)} </Typography>
                                </Box>
                                : ""
                        }

                        <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                            <Typography variant='h4' font='bold'>Shipping</Typography>
                            <Typography variant='h4' font='bold'>{orderDetailData?.shipping?.toLowerCase() == "free" ? orderDetailData?.shipping : `$${orderDetailData?.shipping ?? "00.00"}`}</Typography>
                        </Box>

                        <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                            <Typography variant='h4' font='bold'>Sales Tax</Typography>
                            <Typography variant='h4' font='bold'>${orderDetailData?.sales_tax ?? "00.00"}</Typography>
                        </Box>
                        
                        {orderDetailData?.refund &&(
                            <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                                <Typography variant='h4' font='bold'>Refund Tax</Typography>
                                <Typography variant='h4' font='bold'>${orderDetailData?.refund ?? "00.00"}</Typography>
                            </Box>
                        )}
                        
                        <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                            <Typography variant='h4' font='bold'>Total</Typography>
                            {orderDetailData?.status == "Refunded"
                                ? <Box isRow sx={{ gap: 12 }}>
                                    <Typography variant='h4' font='bold' sx={{ textDecorationLine: 'line-through' }}>${totalFormat(orderDetailData?.total) ?? "00.00"}</Typography>
                                    <Typography variant='h4' font='bold'>$00</Typography>
                                </Box>
                                :
                                <>
                                <Box isRow sx={{ gap: 12 }}>
                                    {/* Display the first amount with a strikethrough */}
                                    <Typography variant='h4' font='bold' sx={{ textDecorationLine: secondAmount ? 'line-through' : 'none'}}>
                                        ${firstAmount ?? "00.00"}
                                    </Typography>
                                    
                                    {/* Display the second amount */}
                                    {secondAmount && (
                                        <Typography variant="h4" font="bold">
                                        ${secondAmount ?? "00.00"}
                                        </Typography>
                                    )}
                                </Box>
                                </>
                            }

                        </Box>
                    </Box>
                </Box>


                <Box sx={{ marginTop: 12, borderRadius: 3 }} >

                    <Box sx={{ backgroundColor: Colors.white, gap: 4 }}>
                        <LineSepreter height={1} sx={{ marginTop: 8 }} />
                        <Typography variant='h4' font='bold'>Billing address</Typography>
                        <LineSepreter height={1} />

                        <Typography variant='h6'>
                            {orderDetailData?.billing_address?.first_name}
                            {orderDetailData?.billing_address?.last_name}
                        </Typography>
                        <Typography variant='h6'>{orderDetailData?.billing_address?.city}</Typography>
                        <Typography variant='h6'>{orderDetailData?.billing_address?.address_1}, {StateValue(orderDetailData?.billing_address?.state)}, {orderDetailData?.billing_address?.postcode}</Typography>
                        <Typography variant='h6'>{orderDetailData?.billing_address?.phone}</Typography>
                        <Typography variant='h6'>{orderDetailData?.billing_address?.email}</Typography>
                    </Box>
                </Box>

                <Box sx={{ borderRadius: 3 }} >
                    <Box sx={{ backgroundColor: Colors.white, paddingVertical: 16, gap: 4 }}>
                        <LineSepreter height={1} />
                        <Typography variant='h4' font='bold'>Shipping address</Typography>
                        <LineSepreter height={1} />

                        <Typography variant='span'>
                            {orderDetailData?.shipping_address?.first_name}
                            {orderDetailData?.shipping_address?.last_name}
                        </Typography>
                        <Typography variant='h6'>{orderDetailData?.shipping_address?.city}</Typography>
                        <Typography variant='h6'>{orderDetailData?.shipping_address?.address_1}, {StateValue(orderDetailData?.shipping_address?.state)}, {orderDetailData?.shipping_address?.postcode}</Typography>
                    </Box>
                </Box>
            </BgCard>
        </ScrollView>
    )
}

export default OrderDetail

const styles = StyleSheet.create({})