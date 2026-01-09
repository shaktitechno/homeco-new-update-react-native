import { Button, ScrollView, StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator, FlatList, useWindowDimensions, Platform } from 'react-native'
import React, { ElementRef, Fragment, useEffect, useRef, useState,useMemo } from 'react'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import Typography from 'components/typography/typography'
import IconImage from 'components/iconImage/iconImage'
import NeutralBtn from 'components/button/neutralBtn'
import Colors from 'constants/colors'
import SecondryBtn from 'components/button/secondryBtn'
import RBSheet from 'react-native-raw-bottom-sheet';
import InputCheckBox from 'components/input/inputChackBox'
import PrimaryBtn from 'components/button/primaryBtn'
import InputField from 'components/input/inputField'
import { CommonActions, useNavigation, useRoute } from '@react-navigation/native'
import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addToCart, getCart, productList } from 'httpApi/apiRequest'
import InputDropdown from 'components/input/inputDropdown'
import DimensionFilter from 'sections/dimensionFilter'
import Loader from 'sections/loader'
import ProductListSkeleton from 'sections/productListSkeleton'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import Toast from 'react-native-simple-toast';
import LineSepreter from 'components/sepreter/lineSepreter'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import ModalView from 'components/modal/modal'
import Font from '../../constants/font'

const cardData = [
    {
        title: "WS-B09F",
        itemNo: "WSB09F",
        image: require("assets/images/base-cabinet.png"),

        subTitle: "Base Full Door Cabinet",
        Dimensions: {
            Width: "9",
            Height: "34 1/2"
        },
        Depth1: {
            value: "24",
            include: "Not including the doors"
        },
        Depth2: {
            value: "24",
            include: "Including the doors"
        },
        Door: "1",
        Drawer: "0",
        price: "148",
    },
    {
        title: "WS-B09F",
        itemNo: "WSB09F",
        image: require("assets/images/door-cabinet.png"),

        subTitle: "Base Full Door Cabinet",
        Dimensions: {
            Width: "9",
            Height: "34 1/2"
        },
        Depth1: {
            value: "24",
            include: "Not including the doors"
        },
        Depth2: {
            value: "24",
            include: "Including the doors"
        },
        Door: "1",
        Drawer: "0",
        price: "148"
    },
    {
        title: "WS-B09F",
        itemNo: "WSB09F",
        image: require("assets/images/base-cabinet.png"),
        subTitle: "Base Full Door Cabinet",
        Dimensions: {
            Width: "9",
            Height: "34 1/2"
        },
        Depth1: {
            value: "24",
            include: "Not including the doors"
        },
        Depth2: {
            value: "24",
            include: "Including the doors"
        },
        Door: "1",
        Drawer: "0",
        price: "148"
    },
    {
        title: "WS-B09F",
        image: require("assets/images/door-cabinet.png"),
        itemNo: "WSB09F",
        subTitle: "Base Full Door Cabinet",
        Dimensions: {
            Width: "9",
            Height: "34 1/2"
        },
        Depth1: {
            value: "24",
            include: "Not including the doors"
        },
        Depth2: {
            value: "24",
            include: "Including the doors"
        },
        Door: "1",
        Drawer: "0",
        price: "148"
    }
]

const ProductList = () => {
    const { width, height, } = useWindowDimensions();
    const tabBarHeight = useBottomTabBarHeight();
    const [filter, setFilter] = useState({ width: [], height: [], length: [], category: ['view_all'] })
    const refRBSheet = useRef<ElementRef<typeof RBSheet>>();
    const navigation = useNavigation()
    const [countMap, setCountMap] = useState({})
    const [selectedBtn, setSelectedBtn] = useState()
    const [selectedItem, setSelectedItem] = useState({})
    const [selectedLoading, setSelectedLoading] = useState(false)
    const [isFilterApplied, setIsFilterApplied] = useState(false);

    useEffect(() => {
        // Check if any value exists in width, height, or length
        const hasFilters = filter.width.length > 0 || filter.height.length > 0 || filter.length.length > 0;
        const isViewAllSelected = filter.category.length === 1 && filter.category.includes('view_all');

        setIsFilterApplied(!isViewAllSelected || hasFilters);
    }, [filter]);

    // console.log("countMap_______________________", countMap)

    // console.log("filter", filter)




    const route = useRoute();
    const { id } = route.params
    const queryClient = useQueryClient()

   

    const { data: mycartData, refetch: mycartDataRefetch, isLoading: mycartDataIsLoading } = useQuery({
        queryKey: ["myCart"],
        queryFn: () => getCart().then(d => d.data.data),
    })
  
    const { data, isLoading, refetch, isFetching, isPending, isFetchingNextPage, hasNextPage, isPlaceholderData, fetchNextPage } = useInfiniteQuery({
        queryKey: ["proddatauctList", id, JSON.stringify(filter)],
        queryFn: ({ pageParam }) => productList({
            id: id,
            page: pageParam,
            category: filter?.category[0],
            width: filter?.width,
            height: filter?.height,
            length: filter?.length,
        }
        ).then(d =>d.data),
        getNextPageParam: (lastPage, pages) => lastPage?.data?.next_page ? lastPage.data.next_page : null,
        initialPageParam: 1,
        placeholderData: (previousData, previousQuery) => previousData,
    })
  

    // const productListData = data?.pages[0].data;
    const [LoadData, setLoadData] = useState(true);
    const productListData = useMemo(() => {
        if (data?.pages[0]) {
            console.log("------reandom-----",data)
            setLoadData(false)
            return data?.pages?.[0]?.data || null;
        }
    }, [data]);


    const increaseQuantity = (id: number) => {
        // console.log("mycartData", mycartData?.items)
        // console.log("mycartDataProcduct", id)
        const isTouch = mycartData?.items?.find((p) => (p?.variation_id == id))

        // console.log("isTouch", isTouch)


        setCountMap(p => {
            const count = (p[id]?.count ? p[id]?.count + 1 : 2)
            return {
                ...p,
                [id]: {
                    count,
                    touch: isTouch?.quantity != count
                }
            }
        })
    }

    const decreaseQuantity = (id: number) => {
        const isTouch = mycartData?.items?.find((p) => (p?.variation_id == id))

        setCountMap(p => {

            const count = (p[id]?.count && p[id]?.count > 2 ? p[id]?.count - 1 : 1)

            return {
                ...p,
                [id]: {
                    count,
                    touch: isTouch?.quantity != count
                }
            }
        })
    }


    const { mutate: productAddToCart, isPending: productAddToCartPending, } = useMutation({
        mutationFn: ({ productId, varitionId }) => addToCart({
            product_id: productId,
            quantity: countMap[varitionId]?.count ?? 1,
            variation_id: varitionId
        }),
        onMutate: ({ productId, varitionId }) => {
            setSelectedLoading(true);
            setCountMap(p => {
                const exist = p[varitionId]
                if (exist) {
                    return p
                }
                return {
                    ...p,
                    [varitionId]: {
                        count: exist?.count ?? 1,
                        touch: Boolean(!exist)
                    }
                }
            })

        },
        onSuccess: (data, variable) => {
            const item = selectedItem[variable.productId];
            const productData = {
                ...item,
                name: item.title,
                product_id: item.product_id,
                variation_id: item.variation_id,
                sub_title: item.sub_title,
                thumbnail: item.image,
                product_type: item.is_sample ? "sample" : "product",
                dimensions: item.dimension,
                price: item.finalize_price,
                sku: item.sku,
                quantity: countMap[variable?.varitionId]?.count ?? 1,
                door_type: "fulldoor",
                line_total: 0,
                
            }
            // queryClient.invalidateQueries({ queryKey: ['myCart'] })
            // queryClient.setQueryData( ['myCart'])
           // console.log("daaaata_:", data.data)
            //console.log("productData item:", item)
            Toast.show(data?.data?.message, Toast.LONG);
            try {
                queryClient.setQueryData(["myCart"],
                    (prevUsers: any | undefined) => prevUsers
                        ? {
                            ...prevUsers, isModified: true, items: [
                                productData, ...(prevUsers?.items ? prevUsers?.items : [])
                            ],
                            cart_total: prevUsers.cart_total != null ? Number(prevUsers.cart_total) : 0  + Number(item.finalize_price)
                        }
                        : { items: [productData], isModified: true }
                )
            } catch (error) {
                console.log("add cart error", error)
            }
            finally {
                console.log("finally calling")
                setSelectedItem(p => ({ ...p, [variable.productId]: undefined }))
                setSelectedLoading(false);
            }
            // queryClient.invalidateQueries({ queryKey: ['myCart'] })
            // queryClient.setQueryData(['myCart'], (dt) => ([data, ...dt]))
            // navigation.navigate('Cart', { screen: 'my-cart' } as never)
        }
    })

   
    const isInCart = (item) => {

        const ite = mycartData?.items?.find((p) => (p?.variation_id == item?.variation_id))
     
        if (!ite) {
            return false
        } 
       
        return (
            ite?.quantity == countMap[item?.variation_id]?.count
        )
    }

    const navigateToCart = () => {
        // navigation.navigate('Cart' as never)
        // setTimeout(()=>{
        //     navigation.navigate('my-cart')
        // }, 1)

        navigation.navigate("Cart" as never)
        setTimeout(() => {
            navigation.dispatch(
                CommonActions.navigate("My Cart")
            );
        }, 1)
    }

    // if (isLoading && !isFetchingNextPage) {
    //     return (<ProductListSkeleton />)
    // }

    const [isModal, setIsModal] = useState(false)
    const [isModalImage , setIsModalImage ] = useState(null)

    return (
        < Box>
            
            {
                LoadData
                    ? 
                    <ProductListSkeleton />
                    :
                    <Box>
                        <BgCard sx={{ margin: 16 }}>
                            <Box isRow justify='space-between'>
                                <Box>
                                    <TouchableOpacity onPress={() => navigation.goBack()}>
                                        <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                                    </TouchableOpacity>
                                </Box>
                                <Typography variant='h3' align='center' color='black' font='bold' text={productListData?.name} sx={{ flex: 1, marginRight: 24 }} />
                            </Box>
                            <LineSepreter height={1} />

                            <Box isRow sx={{ gap: 16, marginTop: 16 }}>
                                <Box>
                                    <Image style={{ height: 74, width: 56 }} source={{ uri: productListData?.image }} />
                                </Box>
                                <Box>
                                    <Typography variant='h4' font='bold' color='black'  >{productListData?.name}</Typography>
                                    <Typography variant='span' font='regular' sx={{ marginTop: 4 }}  >Line #{productListData?.line_sku}</Typography>
                                    {/* <Box isRow items='center' sx={{ gap: 8, marginTop: 8 }}>
                                        <IconImage width={18} height={18} src={require("assets/icons/card-icon.png")} />
                                        <Typography variant='span' color='black' font='regular'>{productListData?.financing_availables}</Typography>
                                    </Box> */}
                                    {/* <Box isRow items='center' sx={{ gap: 8, marginTop: 4 }}>
                                        <IconImage width={18} height={18} src={require("assets/icons/shipping-truck-icon.png")} />
                                        <Typography variant='span' font='regular' color='black'>{productListData?.free_shipping}</Typography>
                                    </Box> */}
                                </Box>
                            </Box>
                        </BgCard>

                        <BgCard sx={{
                            marginTop: 8,
                            borderBottomRightRadius: 0,
                            borderBottomLeftRadius: 0,
                        }}>
                            <Box isRow>
                                <Typography variant='h6' color='textNeutral' sx={{flex: 1, flexWrap: "wrap" }}>Total of {productListData?.total_found_products} products are available in this style</Typography>
                                <NeutralBtn handlePress={() => refRBSheet?.current?.open() as never} sx={{ marginLeft: "auto", borderColor: isFilterApplied ? Colors.textPrimary : Colors.black }}>
                                    <Box isRow sx={{ gap: 8 }}>
                                        <IconImage width={24} height={24} src={require("assets/icons/filter-icon.png")} color={isFilterApplied ? "textPrimary" : "black"} />
                                        <Typography sx={{color:isFilterApplied ? Colors.textPrimary :Colors.black}}>Filters</Typography>
                                    </Box>
                                </NeutralBtn>
                            </Box>
                           
                            <Box sx={{ marginTop: 16, 
                                height: height - (Platform.OS == "ios" ? 380: 362), 
                                paddingBottom: tabBarHeight }}>
                                <FlatList
                                    style={{ flex: 1, }}
                                    contentContainerStyle={{ minHeight: "100%" }}
                                    data={data?.pages?.map(group => group.data.items).flat()}
                                    onEndReachedThreshold={0.2}
                                    numColumns={1}
                                    ListFooterComponent={
                                        hasNextPage
                                            ? <Box justify='center' items='center' sx={{ flex: 1, height: 300 }}>
                                                <ActivityIndicator size={'large'} color={Colors.primary} style={{ margin: "auto" }} />
                                            </Box>
                                            : null
                                    }
                                    onEndReached={() => {
                                        if (hasNextPage) {
                                            fetchNextPage()
                                        }
                                    }}
                                    ItemSeparatorComponent={item => item.product_id}
                                    // ListFooterComponent={<Box>
                                    //     {isFetchingNextPage ? <ActivityIndicator /> : null}
                                    // </Box>}
                                    ListEmptyComponent={<Box >
                                        <Text>No Data at the moment</Text>
                                    </Box>}

                                    renderItem={({ item, index, separators }) => (
                                        !item ? <Box isRow justify='center' items='center' sx={{ flex: 1 }} >
                                            <Typography color='textNeutral' align='center' variant='h4' >No data at the moment</Typography>
                                        </Box> :

                                            <Box key={item?.product_id} sx={{
                                                borderColor: Colors.inputBorderPrimary, borderWidth: 1,
                                                marginTop: 16,
                                                borderRadius: 6,
                                                padding: 16,
                                                flex: 1
                                            }}>

                                                <Box isRow justify='space-between' sx={{ gap: 8 }}>
                                                    <Box sx={{ flex: 1 }} >
                                                        {/* function */}
                                                        <TouchableOpacity onPress={() => { setIsModal(true), setIsModalImage(item?.image) }}>
                                                            <Image source={{ uri: item?.image }} style={{
                                                                flex: 1,
                                                                minHeight: 80,
                                                                minWidth: 80,
                                                                alignItems: "center",
                                                                justifyContent: "center", objectFit: "contain"
                                                                }} />
                                                        </TouchableOpacity>
                                                    </Box>
                                                    <Box sx={{ flex: 2 }}>
                                                        <Box isRow justify='space-between' items='flex-start' sx={{ flexWrap: "wrap", flex: 1 }}>
                                                            <Typography variant='h4' font='bold' sx={{ marginTop: 6 }} >{item?.title}</Typography>
                                                            <Typography variant='h6' sx={{fontSize:12}}>item # {item?.sku}</Typography>
                                                        </Box>
                                                        <Typography variant='h5' sx={{ marginTop: 8 }}>{item?.sub_title}</Typography>
                                                        <Box isRow sx={{ flexWrap: "wrap", gap: 6, flex: 1, marginTop: 6 }}>
                                                            <Typography variant='span'>Dimensions:</Typography>
                                                            {
                                                                item?.dimension?.map((dimension, ind) => (
                                                                    <Typography key={ind} variant='span'> {dimension?.trim()}</Typography>
                                                                ))
                                                            }
                                                        </Box>

                                                        {
                                                            item?.msrp_price
                                                                ? <Box isRow sx={{ gap: 28, marginTop: 8 }}>
                                                                    <Box isRow sx={{ gap: 6 }}>
                                                                        <Typography variant='span'>MSRP</Typography>
                                                                        {/* <Typography variant='h3' color='textPrimary' font='bold'>${item?.msrp_price}</Typography> */}
                                                                        <Typography variant='h4' font='bold' color='textPrimary' sx={{ textDecorationLine: 'line-through' }}>${item?.msrp_price ?? "00.00"}</Typography>
                                                                    </Box>
                                                                </Box>
                                                                : null
                                                        }

                                                        <Box isRow sx={{ gap: 28, marginTop: 8 }}>
                                                            <Box isRow sx={{ gap: 6 }}>
                                                                <Typography variant='h4' font='bold'>Our Price</Typography>
                                                                <Typography variant='h3' color='textPrimary' font='bold'>${item?.finalize_price}</Typography>
                                                            </Box>
                                                        </Box>

                                                    </Box>
                                                </Box>
                                                <Box isRow justify='space-between' sx={{ marginTop: 16 }}>
                                                    <Box isRow sx={{ gap: 6 }}>
                                                        <Box isRow justify='space-between' sx={{ borderWidth: 1, borderRadius: 6, borderColor: Colors.inputBorderPrimary }}>
                                                            <TouchableOpacity onPress={() =>{ 
                                                                 if (!selectedLoading) {
                                                                    decreaseQuantity(item?.variation_id)
                                                                 }
                                                            }} style={{ backgroundColor: Colors.inputBorderPrimary, paddingVertical: 2, height: "100%", paddingHorizontal: 12 }}>
                                                                <Typography> − </Typography>
                                                            </TouchableOpacity>
                                                            <Typography variant='h5' font='bold' sx={{ paddingHorizontal: 6 }}>{countMap[item?.variation_id]?.count ?? 1}</Typography>
                                                            <TouchableOpacity onPress={() => {
                                                                    if (!selectedLoading) {
                                                                        increaseQuantity(item?.variation_id)
                                                                    }
                                                                }} style={{ backgroundColor: Colors.inputBorderPrimary, paddingVertical: 2, paddingHorizontal: 12 }}>
                                                                <Typography>  + </Typography>
                                                            </TouchableOpacity>
                                                        </Box>
                                                    </Box>
                                                    <TouchableOpacity style={[styles.btn, {
                                                            padding: 6, paddingHorizontal: 2, borderRadius: 4,
                                                            width: 100,
                                                            height: 28.8,
                                                        }]} onPress={() => {
                                                        isInCart(item)
                                                            ? navigateToCart()
                                                            :
                                                            productAddToCart({ productId: item.product_id , varitionId: item.variation_id })
                                                        setSelectedBtn(item.product_id)
                                                        setSelectedItem(p => ({ ...p, [item.product_id]: item }))
                                                    }} >
                                                        {selectedBtn === item.product_id && selectedLoading && (
                                                            <ActivityIndicator  color={Colors.white}/>
                                                        )}
                                                        <Typography variant='h5' color='textTertiary' font='regular' align='center' sx={{
                                                        justifyContent:"center",marginBottom:3}}> {isInCart(item) ? "View Cart" : 'Add to Cart'}</Typography>
                                                    </TouchableOpacity>
                                                </Box>
                                            </Box>
                                    )}
                                />

                                {/* Modal Image */}
                                <ModalView modalVisible={isModal} setModalVisible={() => setIsModal(false)}>
                                    <Box sx={styles.modalView}>
                                        <Image source={{ uri: isModalImage }} style={{
                                            flex: 1,
                                            minHeight: 300,
                                            width: "100%",
                                            minWidth: 390,
                                            alignItems: "center",
                                            justifyContent: "center", objectFit: "contain",
                                           
                                        }} />
                                    </Box>
                                </ModalView>
                                {/* {
                            productListData?.items?.map((productItem) => (
                                <Box key={productItem?.product_id} sx={{
                                    borderColor: Colors.inputBorderPrimary, borderWidth: 1,
                                    marginTop: 16,
                                    borderRadius: 6,
                                    padding: 16
                                }}>
                                    <Box isRow justify='space-between' sx={{ gap: 8 }}>
                                        <Box sx={{ flex: 1 }}>
                                            <Image source={{ uri: productItem?.image }} style={{
                                                flex: 1,
                                                minHeight: 80,
                                                minWidth: 80,
                                                alignItems: "center",
                                                justifyContent: "center", objectFit: "contain"
                                            }} />
                                        </Box>
                                        <Box sx={{ flex: 2 }}>
                                            <Box isRow justify='space-between' items='flex-start' sx={{ flexWrap: "wrap", flex: 1 }}>
                                                <Typography variant='h4' font='bold' sx={{ marginTop: 6 }} >{productItem?.title}</Typography>
                                                <Typography variant='h5'>item # {productItem?.sku}</Typography>
                                            </Box>
                                            <Typography variant='h5' sx={{ marginTop: 8 }}>{productItem?.sub_title}</Typography>
                                            <Box isRow sx={{ flexWrap: "wrap", gap: 6, flex: 1, marginTop: 6 }}>
                                                <Typography variant='span'>Dimensions:</Typography>
                                                {
                                                    productItem?.dimension?.map((dimension, ind) => (
                                                        <Typography key={ind} variant='span'> {dimension.trim()}</Typography>
                                                    ))
                                                }
                                            </Box>

                                            <Box isRow sx={{ gap: 28, marginTop: 8 }}>
                                                <Box isRow sx={{ gap: 6 }}>
                                                    <Typography variant='span'>Our Price</Typography>
                                                    <Typography variant='h3' color='textPrimary' font='bold'>${productItem?.finalize_price}</Typography>
                                                </Box>
                                            </Box>

                                        </Box>
                                    </Box>
                                    <Box isRow justify='space-between' sx={{ marginTop: 16 }}>
                                        <Box isRow sx={{ gap: 6 }}>
                                            <Box isRow justify='space-between' sx={{ borderWidth: 1, borderRadius: 6, borderColor: Colors.inputBorderPrimary }}>
                                                <TouchableOpacity onPress={() => decreaseQuantity(productItem?.variation_id)} style={{ backgroundColor: Colors.inputBorderPrimary, paddingVertical: 2, height: "100%", paddingHorizontal: 12 }}>
                                                    <Typography> − </Typography>
                                                </TouchableOpacity>
                                                <Typography variant='h5' font='bold' sx={{ paddingHorizontal: 6 }}>{countMap[productItem?.variation_id] ?? 1}</Typography>
                                                <TouchableOpacity onPress={() => increaseQuantity(productItem?.variation_id)} style={{ backgroundColor: Colors.inputBorderPrimary, paddingVertical: 2, paddingHorizontal: 12 }}>
                                                    <Typography>  + </Typography>
                                                </TouchableOpacity>
                                            </Box>
                                        </Box>
                                        <PrimaryBtn isSubmitting={productAddToCartPending} handlePress={() => {
                                            productAddToCart(
                                                {
                                                    productId: productItem.product_id,
                                                    varitionId: productItem.variation_id
                                                }
                                            )
                                            setSelectedBtn(productItem.product_id)
                                        }}
                                            selectedBtn={selectedBtn}
                                            isSelected={productItem.product_id}
                                            sx={{
                                                padding: 6, paddingHorizontal: 14, borderRadius: 4,
                                                width: productAddToCartPending ? 100 : "auto",
                                                height: productAddToCartPending ? 28.8 : 28.8
                                            }}>
                                            <Typography variant='h5' color='textTertiary' font='regular' align='center'>Add to Cart</Typography>
                                        </PrimaryBtn>
                                    </Box>
                                </Box>
                            ))
                        } */}
                            </Box>
                        </BgCard>
                    </Box>
            }






            <ScrollView>
                <View style={{ flex: 1 }}>
                    {/* <Button
                        title="OPEN BOTTOM SHEET"
                        onPress={() => refRBSheet?.current?.open()}
                    /> */}
                    <RBSheet
                        height={560}
                        ref={refRBSheet as never}
                        useNativeDriver={false}
                        customStyles={{
                            // wrapper: {
                            //     backgroundColor: 'transparent',
                            // },
                            draggableIcon: {
                                // backgroundColor: '#000',
                            },
                            container: {
                                borderRadius: 12,
                                borderBottomRightRadius: 0,
                                borderBottomLeftRadius: 0
                            }
                        }}
                        customModalProps={{
                            // animationType: 'slide',
                            statusBarTranslucent: true,
                        }}
                        customAvoidingViewProps={{
                            enabled: true,
                        }}>
                        <DimensionFilter
                           
                            isFetching={isFetching}
                            productListData={productListData}
                            filter={filter}
                            filterClickHandler={async (value) => {
                                // refRBSheet.current?.close() as never
                                setTimeout(() => {
                                    setFilter(value);
                                    refetch()
                                }, 500)
                            }}
                            onClose={() => refRBSheet.current?.close() as never}
                        />
                    </RBSheet>
                </View>
            </ScrollView>

        </Box>
    )
}

export default ProductList

const styles = StyleSheet.create({
    modalView: {
        minWidth: 200,
        width: "100%",
        marginTop: 5,
        padding: 12,
        backgroundColor: Colors.white,
        backfaceVisibility: 'hidden',
        borderRadius: 8,
        alignItems: 'center',
        borderStyle: "solid",
        shadowRadius: 4,
        height: 300,
         overflow:'hidden'
    },
    btn: {
        backgroundColor: Colors.primary,
        padding: 10,
        gap: 10,
        borderRadius: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 2,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        fontFamily: Font.bold
    },
})