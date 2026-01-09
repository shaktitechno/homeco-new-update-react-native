import { ActivityIndicator, Alert, FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { isPlatformPaySupported, PlatformPay, useStripe } from '@stripe/stripe-react-native'
import React, { useState } from 'react'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import Typography from 'components/typography/typography'
import LineSepreter from 'components/sepreter/lineSepreter'
import PrimaryBtn from 'components/button/primaryBtn'
import { useNavigation } from '@react-navigation/native'
import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query'
import { clearCheckout, orderCancel, orderList, repayment } from 'httpApi/apiRequest'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { monthDateYearFormate } from 'utils/dateUtil'
import Loader from 'sections/loader'
import OrdersSkeleton from 'sections/ordersSkeleton'
import SecondryBtn from 'components/button/secondryBtn'
import { useGlobalContext } from 'context/globleContaxt'
import ModalView from 'components/modal/modal'
import Toast from 'react-native-simple-toast';
const OrderListing = () => {
    const { initPaymentSheet, presentPaymentSheet, confirmPlatformPayPayment } = useStripe();
    const [isCancelModal, setIsCancelModal] = useState<null | string>(null);
    const { user } = useGlobalContext()
    const navigation = useNavigation()
    const insets = useSafeAreaInsets();
    const [loader, setLoader] = useState(false)


    // const { data, refetch, isLoading, isFetching } = useQuery({
    //     queryKey: ["orderList"],
    //     queryFn: async () => (await orderList())?.data,
    // })

    const { data, isLoading, refetch, isFetching: isOrderListingFetching, isPending, isFetchingNextPage, hasNextPage, isPlaceholderData, fetchNextPage } = useInfiniteQuery({
        queryKey: ["orderList"],
        queryFn: ({ pageParam }) => orderList({
            page: pageParam,
        }
        ).then(d => d.data),
        getNextPageParam: (lastPage, pages) => lastPage?.data?.next_page ? lastPage.data.next_page : null,
        initialPageParam: 1,
        placeholderData: (previousData, previousQuery) => previousData,
    })
    const orderListingData = data?.pages?.map(group => group.data.orders).flat() ?? [];

    const [submittingState, setSubmittingState] = useState(
        orderListingData.reduce((acc, item) => {
          acc[item.id] = false; // Set initial state for each item
          return acc;
        }, {})
      );
    const [submittingCancelState, setSubmittingCancelState] = useState(
        orderListingData.reduce((acc, item) => {
          acc[item.id] = false; // Set initial state for each item
          return acc;
        }, {})
      );
      
    //console.log("orderList___________", JSON.stringify(orderListingData, null, 2))

    const { mutate: cancelOrder, isPending: isCancelPanding } = useMutation({
        mutationFn: (id) => orderCancel({ id }).then(d => d.data),
        onMutate: ((order_id:any) =>{
            setSubmittingCancelState((prev:any) => ({
                ...prev,
                [order_id]: true,
              }));
              
            setIsCancelModal(null)
        }),
        onSuccess: () => {
            refetch()
            Toast.show("Order has been canceled successfully", Toast.LONG);
            
        }
    })
    

    const orderData = data?.data?.orders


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
                Alert.alert('Something went wrong');
                return;
            }

            // 3. Present the Payment Sheet from Stripe
            const paymentResponse = await presentPaymentSheet();

            if (paymentResponse.error) {
                Alert.alert(
                    `Error code: ${paymentResponse.error.code}`,
                    paymentResponse.error.message
                )
            } else {
                console.log('Success', 'Your order is confirmed!');
                await clearCheckout()
                refetch()
                navigation.navigate({ name: "order-success", params: { orderId: data?.data.order_id } } as never)

            }
        } catch (err) {
            console.log("error", err)

        }
    }

    

    const rePay = async (order_id) => {
        setLoader(true)
        const { data } = await repayment({
            "id": order_id
        })
        
        try {
           
            if (!data.success) {
                return Alert.alert(data?.message)
            }
            console.log("repayment------------data", data)
            await onCheckout(data?.data?.payment_intent_secret, data)
        } catch (error) {
            console.log("error", error)
        }
        finally {
            setLoader(false)
            // Reset the specific button's isSubmitting state to false
            setSubmittingState((prev) => ({
            ...prev,
            [order_id]: false,
            }));
        }
    }


    if (isLoading) {
        return (<OrdersSkeleton />)
    }
    return (
        <>  
            {loader && 
                <View style={{position:'absolute', top:0, bottom:0, left:0, right:0, zIndex:1, height:'100%', backgroundColor:"#fff", opacity:0.8}}>
                    <ActivityIndicator size={'large'} color={Colors.primary} style={{ margin: "auto" }} />
                </View>
            }
             

            < Box sx={{
                // paddingTop: insets.top,
                // paddingBottom: insets.bottom,
                flex: 1,
                }} >
                <BgCard sx={{
                marginTop: 24,
                borderBottomRightRadius: 0,
                borderBottomLeftRadius: 0,
                paddingBottom: 40
                }}>

                <Box isRow justify='space-between' >
                    <Box>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                        </TouchableOpacity>
                    </Box>
                    <Typography variant='h3' align='center' font='bold' color='black' text='Orders' sx={{ flex: 1, marginRight: 24 }} />
                </Box>
                <LineSepreter height={1} sx={{ marginTop: 16 }} />



                <FlatList
                    style={{ marginBottom: 36, height: "100%" }}
                    data={orderListingData}
                    onEndReachedThreshold={0.2}
                    keyExtractor={(item) => item?.id}
                    onEndReached={() => {
                        if (hasNextPage) {
                            fetchNextPage()
                        }
                    }}
                    ListFooterComponent={
                        hasNextPage
                            ? <Box justify='center' items='center' sx={{ flex: 1, height: 300 }}>
                                <ActivityIndicator size={'large'} color={Colors.primary} style={{ margin: "auto" }} />
                            </Box>
                            : null
                    }
                    ListEmptyComponent={
                        <Box isRow sx={{ marginTop: 12, gap: 6, backgroundColor: Colors.primary, padding: 12 }} >
                            <IconImage width={24} height={24} color='white' src={require("assets/icons/check-icon.png")} />
                            <Typography sx={{ flexWrap: 'wrap', flex: 1 }} variant='h5' color='textTertiary'>No order has been made yet.</Typography>
                            <Box sx={{ marginLeft: "auto" }}>
                                <SecondryBtn handlePress={() => navigation.navigate("Products" as never)} >
                                    <Typography variant='h5'>Browse products</Typography>
                                </SecondryBtn>
                            </Box>
                        </Box>}
                        renderItem={({ item: order, index, separators }) =>
                        !order ?
                            (
                                <Box isRow key={order.order_id} sx={{ marginTop: 12, gap: 6, backgroundColor: Colors.primary, padding: 12 }} >
                                    <IconImage width={24} height={24} color='white' src={require("assets/icons/check-icon.png")} />
                                    <Typography sx={{ flexWrap: 'wrap', flex: 1 }} variant='h5' color='textTertiary'>No order has been made yet.</Typography>
                                    <Box sx={{ marginLeft: "auto" }}>
                                        <SecondryBtn handlePress={() => navigation.navigate("Products" as never)} >
                                            <Typography variant='h5'>Browse products</Typography>
                                        </SecondryBtn>
                                    </Box>
                                </Box>
                            )
                            :
                            (
                                <Box sx={{ marginTop: 12, gap: 12, }} key={order.order_id}>
                                    {
                                        <Box key={order?.order_id}>
                                            <Box sx={{ backgroundColor: Colors.bgNeutral, padding: 16, borderRadius: 8 }}>
                                                <Box isRow justify='space-between'>
                                                    <Box isRow>
                                                        <Typography variant='h6' font='bold' >Order Id: </Typography>
                                                        <Typography variant='h6'>{order?.order_id}</Typography>
                                                    </Box>
                                                    <Typography>{monthDateYearFormate(order?.order_date)}</Typography>
                                                </Box>
                                                <Box isRow sx={{ marginTop: 8, }}>
                                                    <Typography variant='h6' font='bold' >Status: </Typography>
                                                    <Typography variant='h6'>{order?.status}</Typography>
                                                </Box>
                                                <Box isRow sx={{ marginTop: 8, }}>
                                                    <Typography variant='h3' font='bold' color='black'>Total: </Typography>
                                                    <Typography variant='h4'>${order?.total} For {order?.total_product_count} Items</Typography>
                                                </Box>

                                                {
                                                    order?.status == "Pending payment"
                                                        ? <Box isRow justify='space-between' sx={{ marginTop: 16, gap:4}}>
                                                            
                                                            <PrimaryBtn handlePress={( () => 
                                                            {
                                                                setSubmittingState((prev) => ({
                                                                    ...prev,
                                                                    [order?.order_id]: true,
                                                                    }));
                                                                if(!submittingState[order.order_id]){
                                                                    rePay(order?.order_id)
                                                                }
                                                            })} label='Pay' sx={{ width: 110 }}  isSubmitting={submittingState[order.order_id]}/>

                                                            <PrimaryBtn label='View' sx={{ width: 110 }} handlePress={() => navigation.navigate({ name: "order-detail", params: { id: order?.order_id } } as never)} />
                                                            
                                                            <PrimaryBtn handlePress={() => setIsCancelModal(order?.order_id)} label='Cancel' sx={{ width: 110 }} isSubmitting={submittingCancelState[order.order_id]} />
                                                            <LineSepreter height={1} sx={{ marginTop: 16 }} />
                                                        </Box>
                                                        : <PrimaryBtn label='View' sx={{ width: 110, marginTop: 16 }} handlePress={() => navigation.navigate({ name: "order-detail", params: { id: order?.order_id } } as never)} />
                                                }
                                            </Box>
                                            <LineSepreter height={1} sx={{ marginTop: 16 }} />

                                        </Box>

                                    }
                                </Box>
                            )
                    }
                />
                </BgCard>
                <ModalView modalVisible={Boolean(isCancelModal)} setModalVisible={() => setIsCancelModal(null)}>
                <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 }}>
                    Are you sure you want to cancel order ?
                </Typography>
                <Box isRow justify='center' sx={{ width: "100%", gap: 16, marginTop: 24, marginBottom: 24 }}>
                    <PrimaryBtn handlePress={() => {
                        cancelOrder(isCancelModal)

                    }} sx={{ paddingVertical: 7 }}>
                        <Typography variant='h5' color='textTertiary' sx={{}}>
                            Confirm
                        </Typography>
                    </PrimaryBtn>
                    <SecondryBtn handlePress={() => setIsCancelModal(false)}>
                        <Typography variant='h5' color='textPrimary' >
                            Cancel
                        </Typography>
                    </SecondryBtn>
                </Box>
                </ModalView>
                </Box>
           
        </>
       
    )
}

export default OrderListing

const styles = StyleSheet.create({})