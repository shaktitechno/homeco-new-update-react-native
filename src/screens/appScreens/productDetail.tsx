import { ActivityIndicator, Button, Image, ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native'
import React, { useEffect, useRef, useState, } from 'react'
import BgCard from 'components/card/bgCard'
import Typography from 'components/typography/typography'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import PrimaryBtn from 'components/button/primaryBtn'
import SecondryBtn from 'components/button/secondryBtn'
import LineSepreter from 'components/sepreter/lineSepreter'
import RBSheet from 'react-native-raw-bottom-sheet'
import ModalView from 'components/modal/modal'
import MyQuotation from 'sections/myQuotation'
import { useNavigation, useRoute } from '@react-navigation/native'
import InlineTab from 'components/tab/inlineTab'
import { addToCart, getCart, productDetail, removeCartItem } from 'httpApi/apiRequest'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import Loader from 'sections/loader'
import WebView from 'react-native-webview'
import TextBtn from 'components/button/textBtn'
import Toast from 'react-native-simple-toast';

const feacherCardColor = [
    "#FFCE24",
    "#5D24FF",
]

const fontColor = [
    Colors.black,
    Colors.white,
]

const ProductDetail = () => {
    const refRBSheet = useRef();
    const refRBSheetQuotation = useRef();
    const navigation = useNavigation()
    const [isModal, setIsModal] = useState(false);
    const [undoMap, setUndoMap] = useState({})
    const [selectedItem, setSelectedItem] = useState({})
    const [selectedBtn, setSelectedBtn] = useState()

    const { width } = useWindowDimensions();
    const queryClient = useQueryClient()


    const cabinetSpecifications = [
        {
            key: "Door Style",
            value: "Shaker"
        },
        {
            key: "Door Material",
            value: "Solid wood birch with MDF center core panel"
        },
        {
            key: "Door Construction",
            value: "5-piece construction"
        },
        {
            key: "Door Thickness",
            value: "3/4"
        },
        {
            key: "Box Type",
            value: "American Faceframe / Framed"
        },
        {
            key: "Box Material",
            value: "Plywood all around"
        },
        {
            key: "Box Panel Thickness",
            value: "1/2 Side Panel and 1/4 back panel with 3 frame"
        },
        {
            key: "Box Interior Color",
            value: "Matching door color White Shaker"
        },
        {
            key: "Box Exterior Color",
            value: "Matching door color White Shaker except for back"
        },
        {
            key: "Box Back Panel Included",
            value: "Yes"
        },
        {
            key: "Drawer Face Style",
            value: "Shaker"
        },
        {
            key: "Drawer Box Material",
            value: "Solid wood rubberwood"
        },
        {
            key: "Drawer Box Construction",
            value: "Dovetailed joint construction"
        },
        {
            key: "Dovetailed joint construction",
            value: "Six-way adjustable concealed hinge with Soft Close function"
        },
        {
            key: "Drawer Slides",
            value: "Undermounted with Soft Close function"
        },
    ]

    const tabTitle = [
        "Specifications",
        "Package Content",
        "Manual & Docs",
    ]

    const [tab, setTab] = useState(tabTitle[0])
    console.log("tab", tab)

    const route = useRoute();
    console.log("route", route?.params?.id)

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            // setQuantityMap({})
            if (cartData?.isModified) {
                refetch()
            } else {
                queryClient.setQueryData(["myCart"],
                    (prevUsers: [] | undefined) => prevUsers
                        ? {
                            ...prevUsers, isModified: false,
                        }
                        : {}
                )
            }
        });
        return unsubscribe;

    }, [])


    const { data, refetch, isLoading } = useQuery({
        queryKey: ["productDetail", route?.params?.id],
        queryFn: async () => (await productDetail({ 'id': route?.params?.id }))?.data,
    })

    const productDetailData = data?.data?.item
    // console.log("detailData", productDetailData)


    const { data: cartData, refetch: cartRefetch, isLoading: cartIsLoading } = useQuery({
        queryKey: ["myCart"],
        queryFn: () => getCart().then(d => d.data.data),
    })

    // console.log("getCart", JSON.stringify(cartData, null, 2))


    // const { mutate: cartItemRemove, isPending: cartRemovePending } = useMutation({
    //     mutationFn: (cartKey) => removeCartItem([{
    //         cart_key: cartKey
    //     }]),
    //     onSuccess: () => {
    //         cartRefetch()
    //         queryClient.invalidateQueries({ queryKey: ['myCart'] })
    //     }
    // })


    // const { mutate: cartItemRemove, isPending: cartRemovePending } = useMutation({
    //     mutationFn: (cartKey) => removeCartItem([{
    //         cart_key: cartKey
    //     }]),
    //     onSuccess: () => {
    //         refetch()
    //         queryClient.setQueryData(['myCart'], (old) => old.filter(d => d.id != selectedBtn))
    //         setUndoMap(u => ({
    //             ...u,
    //             [id]: selectedBtn
    //         }))

    //     }
    // })
    // const removeCartItemHandler = (id = '') => {
    //     const timeOutInstance = setTimeout(() => {
    //         cartItemRemove(id as never)
    //     }, 2000)

    //     setSelectedBtn(id)

    //     setUndoMap(u => ({
    //         ...u,
    //         [id]: timeOutInstance
    //     }))
    // }
    // const undoCartItemHandler = (id = '') => {
    //     clearTimeout(undoMap[id])
    //     setUndoMap(u => ({
    //         ...u,
    //         [id]: undefined
    //     }))
    // }


    const { mutate: cartItemRemove, isPending: cartRemovePending } = useMutation({
        mutationFn: (cartKey) => removeCartItem([{
            cart_key: cartKey
        }]),

        onMutate: (variables) => {
            console.log("mutate variable------------------------------", variables)
            const currentItem = cartData?.items?.find((p) => (p.cart_key == variables))
            // queryClient.setQueryData(['myCart'], (old) => old.filter(d => d.id != selectedBtn))

            queryClient.setQueryData(["myCart"],
                (productData: [] | undefined) => {
                    // console.log("productData", "----------------------", productData.items)


                    return productData
                        ? {
                            cart_total: Number(productData.cart_total ?? 0) ? Number(productData.cart_total) - Number(currentItem.price) : Number(item.price),
                            ...productData, isModified: true,
                            items: productData.items.filter((p) => (p.cart_key != variables))
                        }
                        : {}
                }
            )
            setUndoMap(u => ({
                ...u,
                [variables]: undefined
            }))
        },
        onSuccess: (data) => {
            if (data?.data?.data?.length == 0) {
                refRBSheet?.current.close()
            }
            refetch()
            // queryClient.setQueryData(['myCart'], (old) => old.filter(d => d.id != selectedBtn))
            // setUndoMap(u => ({
            //     ...u,
            //     [id]: selectedBtn
            // }))

        }
    })
    const removeCartItemHandler = (id = '') => {
        const timeOutInstance = setTimeout(() => {
            cartItemRemove(id as never)
        }, 2000)

        setSelectedBtn(id)

        setUndoMap(u => ({
            ...u,
            [id]: timeOutInstance
        }))
    }
    const undoCartItemHandler = (id = '') => {
        clearTimeout(undoMap[id])

        setUndoMap(u => ({
            ...u,
            [id]: undefined
        }))
    }



    const { mutate: productAddToCart, isPending: productAddToCartPending } = useMutation({
        mutationFn: (productId) => addToCart({
            product_id: productId,
            quantity: "1",
            "door_type": "fulldoor"
        }),
        onSuccess: (data, variable) => {
            // queryClient.setQueryData(['myCart'], (dt) => ([data, ...dt]))
            // queryClient.invalidateQueries({ queryKey: ['myCart'] })
            // refetch()
            // console.log("addToCart_______________________", data.data)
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
            queryClient.invalidateQueries({ queryKey: ['myCart'] })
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


    const handleAddToCart = (productDetailData = {}) => {
        const asProductDetailData = productDetailData
        setSelectedItem(p => ({ ...p, [asProductDetailData.id]: asProductDetailData }))
        productAddToCart(asProductDetailData.id)
    }


    // const productAddToCart = async (productId) => {
    //     console.log("productId", productId)
    //     const { data } = await addToCart({
    //         product_id: productId,
    //         quantity: "1",
    //         "door_type": "fulldoor"
    //     })
    //     // queryClient.invalidateQueries({ queryKey: ['myCart'] })
    //     // queryClient.setQueryData(['myCart'], [...data])
    //     refetch()
    //     console.log("addToCart", data)
    // }


    if (isLoading) {
        return (<Loader />)
    }

    return (
        <Box>

            <ScrollView>
                <BgCard sx={{
                    marginTop: 24
                }}>
                    <Box isRow justify='space-between'>
                        <Box>
                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                            </TouchableOpacity>
                        </Box>
                        <Typography variant='h3' align='center' color='black' font='bold' text={productDetailData?.title} sx={{ flex: 1, marginRight: 24 }} />
                    </Box>

                    <Image source={{ uri: productDetailData?.kitchen_image }} style={{
                        flex: 1, width: "100%",
                        borderRadius: 4,
                        minHeight: 200,
                        marginTop: 16
                    }}  ></Image>

                    <Typography variant='h3' font='bold' sx={{ marginTop: 16 }}>{productDetailData?.title}</Typography>

                    <Box isRow justify='space-between' sx={{ marginTop: 16, gap: 8 }}>
                        {/* <Box isRow sx={{ gap: 8, flex: 1 }}>
                            <IconImage width={24} height={24} src={require("assets/icons/card-icon.png")} />
                            <Typography variant='span' sx={{}}>{productDetailData?.financing_available}</Typography>
                        </Box> */}

                        {/* <Box isRow sx={{ gap: 8, flex: 1 }}>
                            <IconImage width={24} height={24} src={require("assets/icons/shipping-truck-icon.png")} />
                            <Typography variant='span' sx={{ flex: 1, flexWrap: "wrap" }}>{productDetailData?.free_shipping}</Typography>
                        </Box> */}
                    </Box>

                    <Box sx={{ marginTop: 16 }} >
                        <Box sx={{
                            backgroundColor: Colors.black,
                            borderTopLeftRadius: 3, borderTopRightRadius: 3,
                            padding: 4
                        }}>
                            <Typography variant='span' color='textTertiary' font='bold'>{productDetailData?.title}</Typography>
                        </Box>
                        <Box isRow justify='space-between' sx={{ backgroundColor: Colors.bgNeutral, padding: 16, gap: 16 }}>

                            <Typography sx={{ flexWrap: 'wrap', flex: 1 }} variant='span'>{productDetailData?.shopping_content}</Typography>
                            <PrimaryBtn
                                handlePress={() => navigation.navigate({ name: "product-list", params: { id: productDetailData?.id } } as never)}
                            // handlePress={() => refRBSheet.current.open()}
                            >
                                <Typography variant='h6' color='white' font='bold'>Shop Now</Typography>
                            </PrimaryBtn>

                        </Box>
                    </Box>


                    <Box sx={{ marginTop: 16 }} >
                        <Box sx={{
                            backgroundColor: Colors.black,
                            borderTopLeftRadius: 3, borderTopRightRadius: 3,
                            padding: 4
                        }}>
                            <Typography variant='span' color='textTertiary' font='bold'>{productDetailData?.door_sample_heading}</Typography>
                        </Box>
                        <Box isRow justify='space-between' items='flex-start' sx={{ backgroundColor: Colors.bgNeutral, padding: 12, gap: 12 }}>
                            <Box sx={{}}>

                                <Image style={{ height: 60, width: 48 }} source={{ uri: productDetailData?.cabinet_image }} />
                            </Box>
                            <Box sx={{ flex: 1 }}>
                                <Typography sx={{ flex: 1, flexWrap: "wrap" }} variant='span'>{productDetailData?.door_sample_content}</Typography>
                                <Typography sx={{ marginTop: 4 }} variant='span'>{productDetailData?.door_sample_sub_content}</Typography>
                            </Box>

                            <PrimaryBtn
                                handlePress={()  => {

                                    if (cartData?.items?.some((p) => (p?.product_id == productDetailData.id))) {
                                        navigation.navigate('Cart', { screen: 'My Cart' } as never)
                                    } else {
                                        setSelectedBtn(productDetailData?.id)
                                       
                                        handleAddToCart(productDetailData)
                                    }
                                }}
                                sx={{backgroundColor:'#fff', borderWidth: 1,
                                    borderColor: Colors.primary,
                                    borderRadius: 4,}}
                            >
                                 {productAddToCartPending
                                        ? <ActivityIndicator size="small" color={Colors.primary}
                                            style={{ width: 74, height: 16 }}
                                        />
                                        :
                                                
                                     
                                        <Text style={{color:'red'}}>
                                        {
                                                cartData?.items?.some((p) => (p?.product_id == productDetailData.id))
                                        ? "View Sample" : "Add Sample"
                                            }
                                        </Text>
                                      
                                    }
                            </PrimaryBtn>
                           
                        </Box>
                    </Box>


                 

                    <InlineTab
                        tabTitle={tabTitle}
                        setTab={setTab}
                        tab={tab}
                        children={
                            tab == "Specifications" ?
                                <Box sx={{ marginTop: 16 }}>
                                    <Typography variant='h6' font='bold'>Cabinet Specifications</Typography>
                                    {
                                        productDetailData?.specifications?.map((data, ind) => (
                                            <Box key={ind} isRow justify='space-between' sx={{ marginTop: 12 }} >
                                                <Typography variant='span' sx={{ flex: 1 , fontSize:14}}>{data?.specification_label}:</Typography>
                                                <Typography variant='span' sx={{ marginRight: "auto", flex: 1 , fontSize:14}}>{data?.specification_value}</Typography>
                                            </Box>
                                        ))
                                    }
                                </Box>
                                : tab == "Package Content" ? <Box sx={{ marginTop: 16 }}>
                                    <Typography variant='h6' font='bold'>Cabinet Package Content</Typography>
                                    <WebView

                                        originWhitelist={['*']}
                                        source={

                                            productDetailData?.package_content
                                                ? {
                                                    html:
                                                        `<head>
                                                               <base href=""/>
                                                               <meta name="viewport" content="width=device-width, initial-scale=1">
                                                               <style>
                                                                body {
                                                                        font-size: 14px; /* Set your desired font size here */
                                                                        font-family: Arial, sans-serif; /* Optional: Set the font family */
                                                                        line-height: 1.5; /* Optional: Set line-height for readability */
                                                                    }
                                                                                                                            </style>
                                                           </head>
                                                        <body>${productDetailData?.package_content}</body>
                                                    </html>`
                                                }
                                                : { html: "" }
                                        }
                                        style={{ flex: 1, minHeight: 400, marginTop: 12 }}
                                    />
                                </Box>
                                    : tab == "Manual & Docs" ? <Box sx={{ marginTop: 16 }}>
                                        <Typography variant='h6' font='bold'>Cabinet Manual & Docs</Typography>
                                        {/* <Typography sx={{ marginTop: 12 }}>{productDetailData?.manual_docs}</Typography> */}


                                        <WebView

                                            originWhitelist={['*']}
                                            source={

                                                productDetailData?.manual_docs
                                                    ? {
                                                        html:
                                                            `<head>
                                                               <base href=""/>
                                                                 <meta name="viewport" content="width=device-width, initial-scale=1">
                                                                 <style>
                                                                    body {
                                                                        font-size: 14px; /* Set your desired font size here */
                                                                        font-family: Arial, sans-serif; /* Optional: Set the font family */
                                                                        line-height: 1.5; /* Optional: Set line-height for readability */
                                                                    }
                                                                </style>
                                                            </head>
                                                                <body>${productDetailData?.manual_docs}</body>
                                                        </html>`
                                                    }
                                                    : { html: "" }
                                            }
                                            style={{ flex: 1, minHeight: 400, marginTop: 12 }}
                                        />

                                    </Box>
                                        : ""
                        }
                    />

                </BgCard>

                {/* <BgCard sx={{
                    marginTop: 16,
                    marginHorizontal: 12
                }}>
                    <Typography variant='h3' font='bold' align='center'>
                        Get Your Zero Obligation Quote
                    </Typography>
                    <Typography variant='h4' font='regular' align='center' sx={{ marginTop: 12 }}>
                        Goodbye Guestimating. Hello free quote and design!
                    </Typography>
                    <PrimaryBtn handlePress={() => navigation.navigate("help-query" as never)} sx={{ marginTop: 16, width: "50%", marginHorizontal: "auto" }}>
                        <Typography variant='h6' align='center' color='textTertiary' font='bold'>Quote Me</Typography>
                    </PrimaryBtn>
                </BgCard> */}

                <Box sx={{ marginTop: 16 }}>
                    <Typography variant='h3' align='center' font='bold' sx={{ marginTop: 16 }}>{productDetailData?.featured_highlights?.heading}</Typography>
                    <ScrollView horizontal={true} style={{ marginTop: 16 }}>

                        {
                            productDetailData?.featured_highlights?.featured_products?.map((feacher, ind: number) => (
                                <Box key={feacher.title} sx={{ marginTop: 16, marginLeft: 16, backgroundColor: feacherCardColor[ind % 2], width: (width - 64), borderRadius: 12, padding: 32, justifyContent: "center", alignItems: "center" }}>
                                    <Image style={{ height: 90, width: 90, borderRadius: 3 }} source={{ uri: feacher?.image }} />
                                    <Typography variant='h4' font='bold' sx={{ marginTop: 16, color: fontColor[ind % 2] }}>{feacher?.title}</Typography>
                                    <Typography variant='span' align='center' sx={{ marginTop: 16, color: fontColor[ind % 2] }}>{feacher?.description}</Typography>
                                </Box>
                            ))
                        }

                    </ScrollView>
                </Box>
                <BgCard sx={{
                    marginTop: 32,
                    marginBottom: 32,
                    marginHorizontal: 16
                }}>
                    <Typography variant='h3' font='bold' align='center'>
                        {productDetailData?.footer_section?.heading}
                    </Typography>
                    <Typography variant='h4' font='regular' align='center' sx={{ marginTop: 16 }}>
                        {productDetailData?.footer_section?.content}
                    </Typography>
                    <PrimaryBtn
                        handlePress={() => navigation.navigate({ name: "product-list", params: { id: productDetailData?.id } } as never)}
                        sx={{ marginTop: 16, width: "50%", marginHorizontal: "auto" }}
                    >
                        <Typography variant='h6' align='center' color='textTertiary'>Shop Now</Typography>
                    </PrimaryBtn>
                </BgCard>
            </ScrollView>


            <ModalView modalVisible={isModal} setModalVisible={() => setIsModal(false)}>
                <Typography variant='h2' color='textPrimary' font='bold' sx={{}}>
                    IMPORTANT
                </Typography>
                <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 }}>
                    Do you have everything you need? Missing items can delay projects, waste money, and cause frustration!
                </Typography>
                <Typography variant='h6' font='regular' align='center' sx={{ marginTop: 16, lineHeight: 20 }} >
                    Toe kick is the most commonly forgotten item (all of your cabinets will need finished toe kick installed), an extra filter and stick of crown is almost always needed, scribe molding is used where the cabinets meet the walls, and a touch up kit is necessary for a fantastic finish!
                </Typography>
                <Box isRow justify='center' sx={{ width: "100%", gap: 16, marginTop: 24, marginBottom: 24 }}>
                    <PrimaryBtn sx={{ paddingVertical: 7 }}>
                        <Typography variant='h5' color='textTertiary' sx={{}}>
                            I’ve Got What I Need
                        </Typography>
                    </PrimaryBtn>
                    <SecondryBtn>
                        <Typography variant='h5' color='textPrimary' >
                            Return To Shop 
                        </Typography>
                    </SecondryBtn>

                </Box>
            </ModalView>

            <Box style={{ flex: 1 }}>
                <Button
                    title="OPEN BOTTOM SHEET"
                    onPress={() => refRBSheet?.current?.open()}
                />
                <RBSheet
                    height={420}
                    ref={refRBSheet}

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

                    <Box sx={{ padding: 16, }}>
                        <Box isRow sx={{ marginTop: 4, }}>
                            <Typography variant='h3' font='bold'>Your Shopping Cart</Typography>
                            <TouchableOpacity style={{ marginLeft: "auto" }} onPress={() => refRBSheet?.current.close()}>

                                <IconImage width={24} height={24} src={require("assets/icons/cross-icon.png")} />
                            </TouchableOpacity>

                        </Box>
                        <LineSepreter height={1} sx={{ marginTop: 16 }} />
                        <ScrollView>
                            {
                                cartData?.items?.map((cart) => (
                                    Boolean(undoMap[cart?.cart_key])
                                        ?
                                        <TouchableOpacity key={cart?.cart_key} onPress={() => undoCartItemHandler(cart?.cart_key)}>
                                            <Box isRow justify='center' sx={{ backgroundColor: Colors.primary, padding: 4, gap: 4, marginTop: 16 }}>
                                                <IconImage sx={{ tintColor: Colors.white, }} width={15} height={15} src={require("assets/icons/check-icon.png")} />
                                                <Typography variant='span' color='white'>
                                                    "{cart?.name}" removed. Undo?
                                                </Typography>
                                            </Box>
                                        </TouchableOpacity>
                                        :
                                        <Box key={cart?.cart_key}>
                                            <Box isRow justify='space-between' sx={{ marginVertical: 8 }}>
                                                <Box >
                                                    <Typography variant='h4' font='bold'  >{cart?.name} - {cart?.product_type}</Typography>
                                                    <Typography variant='span' font='medium' sx={{ marginTop: 4 }} >Line #{cart?.sku}</Typography>
                                                    {
                                                        cart?.variation_id ?
                                                            <Typography variant='h6' font='bold' sx={{ marginTop: 8 }}>{cart?.sku} -- {cart?.dimensions}</Typography>
                                                            : <Box>
                                                                <Box isRow items='center' sx={{ gap: 4, marginTop: 8 }}>
                                                                    <Typography variant='h6' font='bold' >Door Type:</Typography>

                                                                    <Typography variant='h6'>{cart?.door_type}</Typography>
                                                                </Box>
                                                                <Box isRow items='center' sx={{ gap: 4, marginTop: 8 }}>
                                                                    <Typography variant='h6' font='bold' >Shipping:</Typography>

                                                                    <Typography variant='h6'>{cart?.shipping}</Typography>
                                                                </Box>
                                                                <Box isRow sx={{ marginTop: 8 }}>
                                                                    <Typography variant='span' font='regular' >Line:</Typography>
                                                                    <Typography variant='span' font='regular' >#{cart?.sku}</Typography>
                                                                </Box>
                                                            </Box>
                                                    }

                                                </Box>
                                                <Box>
                                                    <Image source={{ uri: cart?.thumbnail }} style={{
                                                        flex: 1,
                                                        minHeight: 80,
                                                        minWidth: 80,
                                                        alignItems: "center",
                                                        justifyContent: "center", objectFit: "contain"
                                                    }} />
                                                </Box>
                                            </Box>
                                            <LineSepreter height={1} sx={{ marginTop: 8 }} />
                                            <Box isRow justify='space-between' sx={{ paddingHorizontal: 16, paddingVertical: 4 }}>
                                                <Box isRow sx={{ gap: 4 }}>
                                                    <Typography variant='h6' color='textNeutral'>{cart?.quantity} Unit Total:</Typography>
                                                    <Typography color='textNeutral'> | </Typography>

                                                    <TextBtn
                                                        label='Remove'
                                                        handlePress={() => {
                                                            removeCartItemHandler(cart?.cart_key)
                                                            // setSelectedBtn(cart?.cart_key)
                                                        }}
                                                        selectedBtn={selectedBtn}
                                                        isSelected={cart?.cart_key}
                                                        isSubmitting={cartRemovePending}
                                                    />
                                                </Box>

                                                <Typography variant='h6' color='textNeutral'>Modify</Typography>
                                                <Typography variant='h6' font='bold' color='primary'>${cart?.price}</Typography>
                                            </Box>
                                            <LineSepreter height={1} sx={{ marginTop: 8, marginBottom: 16 }} />

                                        </Box>
                                ))
                            }


                            <Box isRow justify='space-between' sx={{ marginTop: 12 }}>
                                <Typography variant='h4' font='regular'>Discount</Typography>
                                <Typography variant='h4' font='bold' color='textPrimary'>- ${cartData?.discount ? cartData?.discount : "00.00"}</Typography>
                            </Box>

                            <Box isRow justify='space-between' sx={{ marginTop: 12 }}>
                                <Typography variant='h4' font='regular'>Cart total</Typography>
                                <Typography variant='h4' font='bold' color='textPrimary'>${Number(cartData?.items?.reduce((acc, item) => (acc + Number(item?.price)), 0) - Number(cartData?.discount ?? 0)).toFixed(2)}</Typography>
                            </Box>
                            <PrimaryBtn handlePress={() => {
                                refRBSheet?.current.close()
                                navigation.navigate('Cart', { screen: 'my-cart' } as never)
                            }} label='View Cart' sx={{ marginTop: 16, marginBottom: cartData?.items?.length == 1 ? 0 : 64 }} />
                        </ScrollView>
                    </Box>
                </RBSheet>
            </Box>


            {/* <View style={{ flex: 1 }}>
                <Button
                    title="OPEN BOTTOM SHEET"
                    onPress={() => refRBSheetQuotation?.current?.open()}
                />
                <RBSheet
                    height={700}
                    ref={refRBSheetQuotation}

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

                    <MyQuotation
                        refRBSheetQuotation={refRBSheetQuotation}
                    />

                </RBSheet>
            </View> */}

        </Box>
    )
}

export default ProductDetail

const styles = StyleSheet.create({})