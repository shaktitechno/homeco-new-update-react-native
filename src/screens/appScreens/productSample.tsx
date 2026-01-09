import { ActivityIndicator, FlatList, Image, ImageBackground, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native'
import React, { Fragment, useEffect, useRef, useState } from 'react'
import Typography from 'components/typography/typography'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import PrimaryBtn from 'components/button/primaryBtn'
import SecondryBtn from 'components/button/secondryBtn'
import NeutralBtn from 'components/button/neutralBtn'
import RBSheet from 'react-native-raw-bottom-sheet';
import ProductFilters from 'sections/productFilters'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { addToCart, cabinetList, cabinetListFilter, getCart } from 'httpApi/apiRequest'
import { keepPreviousData, useInfiniteQuery, useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query'
import Loader from 'sections/loader'
import ProductSkeleton from 'sections/productSkeleton'
import { useGlobalContext } from 'context/globleContaxt'
import Toast from 'react-native-simple-toast';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'


const data = [
    {
        id: 1,
        title: 'Shop cabinets',
        subTitle: "Kitchen Cabinets",
        link: "product-detail",
        image: require("assets/images/royal-blue-door.png"),
    },
    {
        id: 2,
        title: 'Kitchen design',
        subTitle: "Kitchen Cabinets",
        link: "product-detail",
        image: require("assets/images/white-shaker-door.png"),
    },
    {
        id: 3,
        title: 'Order samples',
        subTitle: "Kitchen Cabinets",
        link: "product-detail",
        image: require("assets/images/wooden-door.png"),
    },
    {
        id: 4,
        title: 'Orders and projects',
        subTitle: "Kitchen Cabinets",
        link: "product-detail",
        image: require("assets/images/white-shaker-door.png"),
    },
    {
        id: 5,
        title: 'My Quotation',
        subTitle: "Kitchen Cabinets",
        link: "product-detail",
        image: require("assets/images/royal-blue-door.png"),
    },
    {
        id: 6,
        title: 'FAQ’s',
        subTitle: "Kitchen Cabinets",
        link: "product-detail",
        image: require("assets/images/white-shaker-door.png"),
    },
];

const ProductSample = () => {
    const { width, height, } = useWindowDimensions();
    const [filter, setFilter] = useState({ color: [], type: [], style: [] })
    const [selectedItem, setSelectedItem] = useState({})
    const insets = useSafeAreaInsets();
    const tabBarHeight = useBottomTabBarHeight();
    const queryClient = useQueryClient()
    // const { setCartItems, cartItems } = useGlobalContext()
    // console.log("insets", JSON.stringify(insets), null, 2)
    const refRBSheet = useRef();
    const navigation = useNavigation();
    const [isFilterApplied, setIsFilterApplied] = useState(false);

    useEffect(() => {
        // Check if any value exists in width, height, or length
        const hasFilters = filter.color.length > 0 || filter.type.length > 0 || filter.style.length > 0;
        setIsFilterApplied(hasFilters);
    }, [filter]);

    const { data: cartData } = useQuery({
        queryKey: ["myCart"],
        queryFn: () => getCart().then(d => d.data.data),
    })

    const cartItems = cartData?.items || []

    const { data, isLoading, refetch, isFetching, isPending, isFetchingNextPage, hasNextPage, fetchNextPage } = useInfiniteQuery({
        queryKey: ["productSampleList", JSON.stringify(filter)],
        queryFn: ({ pageParam }) => cabinetList({ ...filter, page: pageParam }).then(d => d.data),
        getNextPageParam: (lastPage, pages) => lastPage?.data?.next_page ? lastPage?.data?.next_page : null,
        initialPageParam: 1,
        placeholderData: (previousData, previousQuery) => previousData,

    })
    const listData = data?.pages?.map(group => group.data.items).flat() ?? [];
    // console.log("sample list data", data)
    // console.log("hasNextPage", JSON.stringify(data?.pages, null, 2))

    const { data: filterData } = useQuery({
        queryKey: ["productFilter"],
        queryFn: async () => (await cabinetListFilter())?.data,
    })

    const { mutate: productAddToCart, isPending: productAddToCartPending } = useMutation({
        mutationFn: (productId) => addToCart({
            product_id: productId,
            quantity: "1",
            "door_type": "fulldoor"
        }),
        onSuccess: (data, variable) => {
            console.log("addToCart_______________________", data.data)
            Toast.show(data?.data?.message, Toast.LONG)
            const item = selectedItem[variable];
            const productData = {
                ...item,
                name: item.title,
                product_id: item.id,
                variation_id: 0,
                price: item.price,
                thumbnail: item.cabinet_image,
                product_type: item.is_sample ? "sample" : "product",
                dimensions: "",
                quantity: 1,
                door_type: "fulldoor",
                line_total: item.line_total,
            }
            // queryClient.invalidateQueries({ queryKey: ['myCart'] })
            // queryClient.setQueryData( ['myCart'])
            try {
                queryClient.setQueryData(["myCart"],
                    (prevUsers: [] | undefined) => prevUsers
                        ? {
                            ...prevUsers, isModified: true, items: [
                                productData, ...(prevUsers?.items ? prevUsers?.items : [])
                            ],
                            cart_total: Number(prevUsers.cart_total ?? 0) + Number(item.price)
                        }
                        : { items: [productData], isModified: true }
                )
            } catch (error) {
                console.log("add cart error", error)
            } finally {
                setSelectedItem(p => ({ ...p, [variable]: undefined }))
            }
        }
    })

    const handleAddToCart = (item = {}) => {
        const asItem = item
        setSelectedItem(p => ({ ...p, [asItem.id]: asItem }))
        productAddToCart(asItem.id)
    }

    useEffect(() => {
        setFilter({ color: [], type: [], style: [] })
    }, []
    )
    if (isFetching && !isFetchingNextPage) {
        return (<ProductSkeleton />)
    }
    // cmsteamdoc@gmail.com
    console.log("---isFilterApplied--",isFilterApplied)
    return (

            <BgCard sx={{
                // paddingTop: insets.top,
                paddingBottom: insets.bottom,
                marginTop: 24,
                borderBottomRightRadius: 0,
                borderBottomLeftRadius: 0,
                paddingHorizontal: 0,
            }}>
                <Box isRow sx={{ padding: 16 }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                    </TouchableOpacity>
                    <Typography variant='h3' color='black' text='My Products' sx={{ marginLeft: 16 }} />
                    {/* <Typography variant='h6' color='textNeutral' sx={{ marginLeft: 4 }}> {data?.data?.found_posts} Results</Typography> */}
                    <NeutralBtn sx={{ marginLeft: "auto", borderColor: isFilterApplied ? Colors.textPrimary :Colors.black }} handlePress={() => refRBSheet?.current?.open()}>
                        <Box isRow sx={{ gap: 8 }}>
                            <IconImage width={24} height={24} src={require("assets/icons/filter-icon.png")}  color={isFilterApplied ? "textPrimary" : "black"} />
                            <Typography sx={{color:isFilterApplied ? Colors.textPrimary :Colors.black}}>Filters</Typography>
                        </Box>
                    </NeutralBtn>
                </Box>

                {/* <Box sx={{marginHorizontal: 12}}>
                    <Box isRow sx={{ gap: 8 }}>
                        <Typography>Colors</Typography>
                        <Box isRow sx={{ backgroundColor: Colors.neutral, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 50 }}>
                            <Typography variant='h6'>Piano Gray</Typography>
                            <TouchableOpacity>
                                <IconImage sx={{ tintColor: Colors.black, }} width={20} height={20} src={require("assets/icons/cross-icon.png")} />
                            </TouchableOpacity>
                        </Box>
                    </Box>
                </Box> */}

                <Box sx={{ marginTop: 16, height: height - (Platform.OS == "ios" ? 220: 208) , marginBottom: 16 , paddingBottom: tabBarHeight }}>
                    <FlatList
                        style={{ flex: 1 }}
                        columnWrapperStyle={{ flex: 1, gap: 16, marginHorizontal: 16, marginVertical: 8, justifyContent: 'space-between' }}
                        // contentContainerStyle={{
                        //     gap: 16,
                        // }}
                        horizontal={false}
                        numColumns={2}
                        data={listData}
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
                        ListEmptyComponent={<Box isRow justify='center' items='center' sx={{ flex: 1 }} >
                            <Typography color='textNeutral' align='center' variant='h4' >No data at the moment</Typography>
                        </Box>}
                        renderItem={({ item, index, separators }) => {
                            const isLast = index == (listData.length - 1);
                            return !item ? <Box isRow justify='center' items='center' sx={{ flex: 1 }} >
                                <Typography color='textNeutral' align='center' variant='h4' >No data at the moment</Typography>
                            </Box> : (
                                <Box sx={{
                                    flex: 1 / 2 - (isLast ? 0.02 : 0),
                                    backgroundColor: 'white',
                                    borderRadius: 6,
                                    shadowColor: 'black',
                                    shadowOffset: {
                                        width: 0,
                                        height: 0,
                                    },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 3,
                                    elevation: 5,
                                }}>
                                    <ImageBackground source={{ uri: item?.kitchen_image }} resizeMode="cover"
                                        imageStyle={{ opacity: 0.4, borderTopLeftRadius: 6, borderTopRightRadius: 6 }}  >
                                        <TouchableOpacity
                                            onPress={() => navigation.navigate({ name: "product-detail", params: { id: item.id } } as never)}
                                        >
                                            <Box sx={{ flex: 1, justifyContent: "flex-end", alignItems: "flex-start", padding: 8, height: 110 }}>
                                                <Image style={{ height: 58, width: 44 }} source={{ uri: item.cabinet_image }} />
                                            </Box>
                                        </TouchableOpacity>
                                    </ImageBackground>
                                    <Box sx={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                                        <TouchableOpacity
                                            onPress={() => navigation.navigate({ name: "product-detail", params: { id: item.id } } as never)}
                                        >
                                            <Typography variant='h3' font='bold' align='center' sx={{ marginTop: 8 }}>{item.title}</Typography>
                                        </TouchableOpacity>
                                        <Typography variant='span' font='bold' align='center' sx={{ marginTop: 8 }}>{"Kitchen Cabinets"}</Typography>

                                        <TouchableOpacity onPress={() => {
                                            if (cartItems?.some((p) => (p?.product_id == item.id))) {
                                                navigation.navigate('Cart', { screen: 'My Cart' } as never)
                                            } else {
                                                handleAddToCart(item)
                                            }
                                        }}
                                        >
                                            {productAddToCartPending && selectedItem && (selectedItem[item.id])
                                                ? <ActivityIndicator size="small" color={Colors.primary} style={{ marginTop: 8 }} />
                                                : <Box isRow sx={{ gap: 8, marginTop: 8 }}>
                                                    <IconImage sx={{ tintColor: Colors.primary }} width={20} height={20} src={require("assets/icons/add-icon.png")} />
                                                    <Typography variant='h6' color='primary' >{
                                                        cartItems?.some((p) => (p?.product_id == item.id))
                                                            ? "View Sample" : "Add Sample"
                                                        // item.sample_butten_text
                                                    }</Typography>
                                                </Box>
                                            }
                                        </TouchableOpacity>

                                    </Box>
                                    <Box sx={{ padding: 8 }}>
                                        <PrimaryBtn sx={{ marginTop: 8 }} handlePress={() => navigation.navigate({ name: "product-list", params: { id: item.id } } as never)}>
                                            <Typography variant='h6' color='textTertiary' align='center'>
                                                Shop Now
                                            </Typography>
                                        </PrimaryBtn>
                                        <SecondryBtn sx={{ marginTop: 8 }} handlePress={() => navigation.navigate({ name: "product-detail", params: { id: item.id } } as never)} >
                                            <Typography variant='h6' sx={{ marginVertical: 2 }} color='textPrimary' align='center'>
                                                Cabinet Details
                                            </Typography>
                                        </SecondryBtn>
                                    </Box>
                                </Box>
                            )
                        }
                        }
                    />
                </Box>

                {/* <Box isRow sx={{ gap: 16, flexWrap: 'wrap', marginTop: 32 }}>
                    {data?.data?.items?.map(item => (
                        <Box
                            key={item.id}
                            sx={{
                                width: ((width / 2) - 24),
                            }}
                        >
                            <Box sx={{
                                backgroundColor: 'white',
                                borderRadius: 6,
                                shadowColor: 'black',
                                shadowOffset: {
                                    width: 0,
                                    height: 0,
                                },
                                shadowOpacity: 0.3,
                                shadowRadius: 3,
                                elevation: 5,
                            }}>
                                <ImageBackground source={{ uri: item.kitchen_image }} resizeMode="cover"
                                    imageStyle={{ opacity: 0.4, borderTopLeftRadius: 6, borderTopRightRadius: 6 }}  >
                                    <TouchableOpacity
                                        onPress={() => navigation.navigate({ name: "product-detail", params: { id: item.id } } as never)}
                                    >
                                        <Box sx={{ flex: 1, justifyContent: "flex-end", alignItems: "flex-start", padding: 8, height: 110 }}>
                                            <Image style={{ height: 58, width: 44 }} source={{ uri: item.cabinet_image }} />
                                        </Box>
                                    </TouchableOpacity>
                                </ImageBackground>
                                <Box sx={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                                    <TouchableOpacity
                                        onPress={() => navigation.navigate({ name: "product-detail", params: { id: item.id } } as never)}
                                    >
                                        <Typography variant='h3' font='bold' align='center' sx={{ marginTop: 8 }}>{item.title}</Typography>
                                    </TouchableOpacity>
                                    <Typography variant='span' font='bold' align='center' sx={{ marginTop: 8 }}>{"Kitchen Cabinets"}</Typography>

                                    <TouchableOpacity onPress={() => {
                                        if (cartItems?.some((p) => (p?.product_id == item.id))) {
                                            // navigation.navigate("my-cart" as never)
                                            navigation.navigate('Cart', { screen: 'my-cart' } as never)
                                        } else {
                                            handleAddToCart(item)
                                        }
                                        // cartItems?.find((p) => (p.product_id == item.id))
                                    }}
                                    >
                                        {productAddToCartPending && selectedItem && (selectedItem[item.id])
                                            ? <ActivityIndicator size="small" color={Colors.primary} style={{ marginTop: 8 }} />
                                            : <Box isRow sx={{ gap: 8, marginTop: 8 }}>
                                                <IconImage sx={{ tintColor: Colors.primary }} width={20} height={20} src={require("assets/icons/add-icon.png")} />
                                                <Typography variant='h6' color='primary' >{
                                                    cartItems?.some((p) => (p?.product_id == item.id))
                                                        ? "View Sample" : "Add Sample"
                                                    // item.sample_butten_text
                                                }</Typography>
                                            </Box>
                                        }
                                    </TouchableOpacity>

                                </Box>
                                <Box sx={{ padding: 8 }}>
                                    <PrimaryBtn sx={{ marginTop: 8 }} handlePress={() => navigation.navigate({ name: "product-list", params: { id: item.id } } as never)}>
                                        <Typography variant='h6' color='textTertiary' align='center'>
                                            Shop Now
                                        </Typography>
                                    </PrimaryBtn>
                                    <SecondryBtn sx={{ marginTop: 8 }} handlePress={() => navigation.navigate({ name: "product-detail", params: { id: item.id } } as never)} >
                                        <Typography variant='h6' sx={{ marginVertical: 2 }} color='textPrimary' align='center'>
                                            Cabinet Details
                                        </Typography>
                                    </SecondryBtn>
                                </Box>
                            </Box>
                        </Box>
                    ))}
                </Box> */}
                <RBSheet
                    height={(height - insets.top) - 64 - (Platform.OS == "ios" ? 0 : 40)}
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
                    <ProductFilters filter={filter}
                        filterClickHandler={async (value) => {
                            refRBSheet.current?.close() as never
                            setTimeout(() => {
                                setFilter(value);
                                refetch()
                            }, 500)
                        }}
                        filterData={filterData?.data}
                        onClosePress={() => refRBSheet.current?.close() as never}
                    />
                </RBSheet>
            </BgCard>

    )
}


export default ProductSample