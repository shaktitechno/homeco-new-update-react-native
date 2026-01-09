import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, Linking } from 'react-native'
import React, { useEffect, useState } from 'react'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Typography from 'components/typography/typography'
import LineSepreter from 'components/sepreter/lineSepreter'
import Colors from 'constants/colors'
import PrimaryBtn from 'components/button/primaryBtn'
import { useNavigation } from '@react-navigation/native'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { emailCart, emptyCart, getCart, removeCartItem, saveAsQuotation, updateCart } from 'httpApi/apiRequest'
import Loader from 'sections/loader'
import TextBtn from 'components/button/textBtn'
import ModalView from 'components/modal/modal'
import SecondryBtn from 'components/button/secondryBtn'
import InputDropdown from 'components/input/inputDropdown'
import Toast from 'react-native-simple-toast';
import MyCartSkeleton from 'sections/myCartSkeleton'
import { useGlobalContext } from 'context/globleContaxt'
import InputField from 'components/input/inputField'
import { address } from 'httpApi/apiRequest'
import ShareCartModal from './shareCartModal'
import Font from 'constants/font'
import FontAwesome from 'react-native-vector-icons/dist/FontAwesome';


const MyCart = () => {
    const queryClient = useQueryClient()
    const navigation = useNavigation()
    const [selectedBtn, setSelectedBtn] = useState('')
    const [isModal, setIsModal] = useState(false);
    const [undoMap, setUndoMap] = useState({})
    const [quantityMap, setQuantityMap] = useState({})
    const [isCartEmptyModal, setIsCartEmptyModal] = useState(false);
    const [isEmailCartModal, setIsEmailCartModal] = useState(false);
    const [quantityChange, setQuantityChange] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [emailAddress, setEmailAddress] = useState([])
  const { user } = useGlobalContext()
  const isCustomer = user?.roles?.includes("customer");

    

    useEffect(() => {
            console.log("emailAddress :",emailAddress)
    },[emailAddress])
    const { data: cartData, refetch, isLoading, isFetching } = useQuery({
        queryKey: ["myCart"],
        queryFn: () => getCart().then(d => d.data.data),
    })

    const [isCartEdit, setIsCartEdit] = useState(true);
    const [isCartUpdate, setIsCartUpdate] = useState(false);
    const [isCartLoader, setIsCartLoader] = useState(false);
    
    useEffect(()=>{
        if(cartData?.items?.length >= 1 && isCartEdit){
            console.log("---if---",isCartLoader)
            setIsCartEdit(true);
            setTimeout(()=>{
                console.log("--ifitem--",isCartLoader)
                setIsCartLoader(false);
            },2500)
        }else if (cartData?.items?.length >= 1 && isCartUpdate){
            console.log("---else if---")
            setIsCartEdit(false);
            setTimeout(()=>{
                console.log("--else if item--",isCartLoader)
                setIsCartLoader(false);
            },2500)
        }else{
            console.log("---else---")
            setTimeout(()=>{
                console.log("--else item--",isCartLoader)
                setIsCartLoader(false);
            },2500)
        }
    },[cartData])
      
    const cartEditScreenhandle = () =>{
        console.log("---cartUpdatePending---",cartUpdatePending,isCartUpdate)
        if(!cartUpdatePending && isCartUpdate){
            console.log("---cartEditScreenhandle if ---",isCartEdit,isCartUpdate)
            setIsCartEdit(!isCartEdit)
            setIsCartUpdate(!isCartUpdate)
        }else{
            console.log("---cartEditScreenhandle else ---",isCartEdit)
            setIsCartEdit(!isCartEdit)
        }
    }

    // useEffect(()=>{
    //     navigation.setOptions({
    //         headerShown: true,
    //         headerTitleStyle: {
    //             fontSize: 18,
    //             color: 'black',
    //             align:"center",
    //         },
    //         headerTitleAlign:"center",
    //         headerRight: () => (
    //             <TouchableOpacity onPress={()=>cartEditScreenhandle()}>
    //                 {isCartEdit === true && cartData?.items?.length >=1 ? (
    //                     <FontAwesome name="pencil-square-o" size={25} color={'#525151'} />
    //                 ) :  isCartEdit ===false && cartData?.items?.length >=1 && (
    //                     <FontAwesome name="eye" size={25} color={'#525151'} />
    //                 )}
    //             </TouchableOpacity>
    //         ),
    //     });
    // },[isCartEdit,cartData])

    const { data:AddressData,} = useQuery({
        queryKey: ["address",],
        queryFn: async () => (await address())?.data,
    })

    // console.log("getCart", JSON.stringify(cartData, null, 2))

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
  
            setQuantityMap({})
            // if (cartData?.isModified) {
            refetch()
            
        });
        return unsubscribe;

    }, [])


    const { mutate: cartItemRemove, isPending: cartRemovePending } = useMutation({
        mutationFn: (cartKey) => removeCartItem([{
            cart_key: cartKey
        }]),

        onMutate: (variables) => {
           
            queryClient.setQueryData(["myCart"],
                (productData: [] | undefined) => {
                    return productData
                        ? {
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
        onSuccess: () => {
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

        setTimeout(()=>{
            console.log("--enter in remove item--",isCartLoader)
            setIsCartLoader(true)
        },2000)
    }
    const undoCartItemHandler = (id = '') => {
        clearTimeout(undoMap[id])

        setUndoMap(u => ({
            ...u,
            [id]: undefined
        }))
        console.log("--enter in undo item--",isCartLoader)
        setTimeout(()=>{
            setIsCartLoader(false)
        },1900);
    }

    // const { mutate: quotationRequest, isPending: quotationRequestPending } = useMutation({
    //     mutationFn: () => saveAsQuotation(),
    //     onSuccess: (data) => {
    //         console.log("data-------------------", data.data)
    //         if (data.data.message == "Please add complete billing address before request quotation.") {
    //             Toast.show(data?.data?.message, Toast.LONG);
    //             setIsModalOpen(false)
    //             navigation.navigate("billing-address" as never)
    //         }
    //         if (data.data.success) {
    //             setIsModalOpen(false)
    //             navigation.navigate('create-quotation' as never)
    //         }
    //     }
    // })

    const { mutate: quotationRequest, isPending: quotationRequestPending } = useMutation({
        mutationFn: () => saveAsQuotation(),
        onSuccess: (data) => {
            console.log("data-------------------", data.data)
            if (data.data.message == "Please add complete billing address before request quotation.") {
                Toast.show(data?.data?.message, Toast.LONG);
                navigation.navigate("billing-address" as never)
            }
            if (data.data.success)
                navigation.navigate('Quotations' as never)
        }
    })

    const { mutate: cartEmpty, isPending: cartEmptyPending } = useMutation({
        mutationFn: () => emptyCart(),
        onMutate: () => {
            setIsCartEmptyModal(false);
        },
        onSuccess: () => {
            queryClient.setQueryData(["myCart"],
                () => ({ items: [] })
            )
            setIsCartUpdate(false)
            Toast.show("Cart has been empty successfully", Toast.LONG);

        }
    })

    const { mutate: cartEmail, isPending: cartEmailPending } = useMutation({
        mutationFn: (emails) => emailCart({
                email:emails
        }),
        onMutate: () => {
            setIsEmailCartModal(false);
        },
        onSuccess: (res) => {
            console.log("cartEmail :",res)
            refetch()
            Toast.show("Your email(s) has been sent!", Toast.LONG);
        }
    })

    const { mutate: cartUpdate, isPending: cartUpdatePending } = useMutation({
        mutationFn: (item) =>
            updateCart(Object.entries(quantityMap)?.map(([key, value]) => ({ cart_key: key, quantity: value ? value :'1 '}))
        ),
        onSuccess: () => {
            refetch()
            Toast.show("Cart has been updated successfully", Toast.LONG);
        }
    })

    const cartDataUpdate = (data:any) =>{
       const updatedQuantityMap = data.reduce((acc: Record<string, string>, item: any) => {
            // Only update if the existing value in quantityMap is empty
            if (quantityMap[item.cart_key] === "") {
                acc[item.cart_key] = item.quantity.toString();
            } else {
                acc[item.cart_key] = quantityMap[item.cart_key]; // Retain existing value
            }
            return acc;
        }, { ...quantityMap });

        console.log("--updatedQuantityMap---",updatedQuantityMap)
        if(updatedQuantityMap){
            cartUpdate(data)
            setQuantityMap(updatedQuantityMap)
        }
    }

    const handleQuantityChange = (val: string, id: string) => {
        console.log("eee---------------------", val)
        const value = val;

        // if (/^[1-9]\d*$/gm.test(value)) {
        //     setQuantityMap(q => ({
        //         ...q,
        //         [id]: value ?? 1
        //     }))
        // }

        setQuantityMap(q => {
            const isValid = /^[1-9]\d*$/gm.test(value) || !value
            console.log("isValid", isValid)
            console.log("qId", q[id])
            return {
                ...q,
                [id]: isValid ? value : cartData?.items?.find(item => item.cart_key === id)?.quantity || "1"
            }
        })
    }

    
    useEffect(() => {
        
        if (AddressData !==null) {
            const data = AddressData?.data?.billing_shipping;
           
        
        }
    },[AddressData])

    if(isCartLoader){
        return (<Loader />)
    }
    else if (isFetching) {
        return (<MyCartSkeleton />)
    }

    return (
        <Box sx={{ flex: 1 }}>

            <Box sx={{ flex: 1, }}>
                {
                    cartData?.items?.length
                        ?
                        <ScrollView>
                            {/* edit cart screen */}
                            {isCartEdit === false &&  (
                            <BgCard sx={{
                                marginTop: 24,
                                borderBottomRightRadius: 0,
                                borderBottomLeftRadius: 0,
                                padding: 16
                            }}>
                                <View style={{ marginTop: 1, }}>
                                    {/*  Back button with screen name */}
                                    <Box isRow justify='center' sx={{ paddingHorizontal: 1, }}>
                                        {/* <Box>
                                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                                <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                                            </TouchableOpacity>
                                        </Box> */}
                                        <Typography variant='h3' align='center' color='black' text="My Cart" font='bold'  sx={{flex: 1}} />
                                        <TouchableOpacity onPress={()=>cartEditScreenhandle()} style={{ marginLeft:"auto"}}>
                                            {/* style={{ padding: 4, backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.inputBorderPrimary, borderRadius: 4 ,marginLeft: "auto"}} */}
                                            {  isCartEdit === false && cartData?.items?.length >=1 && (
                                                <FontAwesome name="eye" size={25} color={'#525151'} />
                                                // <Typography variant='h4' color='black' text="View Cart" font='bold' />
                                            )}
                                        </TouchableOpacity>
                                    </Box>
                                    

                                    {/* Screen name with line sepreter */}
                                    {/* <Typography variant='h3' align='center' color='black' text="My Cart" font='bold' sx={{ flex: 1, marginRight: 24 }} /> */}

                                    <LineSepreter height={1} sx={{ marginTop: 16 }} />                                    
                                    {
                                     cartData?.items?.map((cart) => (
                                        Boolean(undoMap[cart?.cart_key])
                                        ?
                                        <TouchableOpacity key={cart?.product_id} onPress={() => undoCartItemHandler(cart?.cart_key)}>
                                            <Box isRow justify='center' sx={{ backgroundColor: Colors.primary, padding: 4, gap: 4, marginTop: 16 }}>
                                                <IconImage sx={{ tintColor: Colors.white, }} width={15} height={15} src={require("assets/icons/check-icon.png")} />
                                                <Typography variant='span' color='white'>
                                                    "{cart?.name}" removed. Undo?
                                                </Typography>
                                            </Box>
                                        </TouchableOpacity>
                                        :
                                        <> 
                                        <Box key={cart?.product_id}>
                                            <Box isRow justify='space-between'  items='flex-start' sx={{ marginTop: 24}}>
                                                <Box>
                                                    <Image source={{ uri: cart?.thumbnail }} style={{
                                                        flex: 1,
                                                        minHeight: 80,
                                                        minWidth: 80,
                                                        alignItems: "center",
                                                        justifyContent: "center", objectFit: "contain"
                                                        }} />
                                                </Box>
                                                <Box sx={{ flex: 1, marginLeft:5 }}>
                                                    <Typography variant='h6' font='regular'>{cart?.name} - {cart?.product_type}</Typography>
                                                    { cart?.variation_id ?
                                                        <>
                                                            <Typography variant='h6' font='bold' sx={{ marginTop: 8 }}>{cart?.sku} -- {cart?.dimensions}</Typography>
                                                            <Box isRow key={cart?.key} sx={{ marginTop: 8 }}>
                                                                <Typography variant='h5' color='textPrimary'> {cart?.price}</Typography>
                                                                <Typography variant='h5' color='textPrimary'> ×
                                                                    {/* {cart?.quantity} */}
                                                                </Typography>
                                                                <Box sx={{ marginTop: -12 }}>
                                                                    <InputField
                                                                        // placeholder={`${cart?.quantity}`}
                                                                        handleChange={(e) => handleQuantityChange(e, cart?.cart_key)}
                                                                        value={quantityMap[cart?.cart_key] ?? `${cart?.quantity}`}
                                                                        maxLength={5}
                                                                        sx={{
                                                                            height: 53,
                                                                            width: 65,
                                                                            padding:2,
                                                                            marginLeft:1,
                                                                        }}
                                                                    />
                                                                </Box>
                                                            </Box>
                                                        </>
                                                        : 
                                                        <Box>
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
                                                            <Box isRow key={cart?.key} sx={{ marginTop: 8 }}>
                                                                <Typography variant='h5' color='textPrimary'> {cart?.price}</Typography>
                                                                <Typography variant='h5' color='textPrimary'> × {cart?.quantity}</Typography>
                                                            </Box>
                                                        </Box>
                                                    }                    
                                                </Box>
                                                <Box>          
                                                <Typography variant='h6' font='bold' color='textPrimary'>${(Number(cart?.quantity) * Number(cart?.price)).toFixed(2)}</Typography>
                                                    <Box isRow sx={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 28 }}>
                                                        {/* <TextBtn
                                                            label='Removes'
                                                            handlePress={() => {
                                                                removeCartItemHandler(cart?.cart_key)
                                                            }}
                                                            isSubmitting={cartRemovePending}
                                                            selectedBtn={selectedBtn}
                                                            isSelected={cart?.cart_key}
                                                        /> */}
                                                        <TouchableOpacity onPress={() => removeCartItemHandler(cart?.cart_key)}>
                                                            <FontAwesome name="trash" size={18} color="red" />
                                                        </TouchableOpacity>
                                                    </Box>
                                                </Box>
                                            </Box>
                                            <LineSepreter height={1} sx={{ marginTop: 16, }} />
                                        </Box>
                                        </>
                                     ))
                                    }
                                    <Box sx={{
                                        borderRadius: 0,
                                        padding: 0,
                                        marginTop:6
                                    }}>
                                        <Box isRow justify='space-between' sx={{ marginTop: 1 }} >
                                            <Typography variant='h6' >Sub Total</Typography>
                                            <Typography variant='h6' >${Number(cartData?.items?.reduce((acc, item) => (acc + Number(item?.quantity * item?.price)), 0)).toFixed(2)}</Typography>
                                        </Box>
                                        {
                                            cartData?.discount
                                                ? <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                                                    <Typography variant='h6' >Discount</Typography>
                                                    <Typography variant='h6' >-${cartData?.discount ? cartData?.discount : 0}</Typography>
                                                </Box>
                                                : ""
                                        }
                                        {cartData?.coupons && cartData?.coupons.length ? cartData.coupons?.map((coupon, ind) =>
                                            <Box isRow key={ind} justify='space-between' sx={{ marginTop: 8 }}>
                                                <Typography variant='h6' >Coupon : {coupon.code} </Typography>
                                                <Typography variant='h6' >${coupon.amount}</Typography>
                                            </Box>) : null}

                                        {cartData["quotation-discount"] ? <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                                            <Typography variant='h6' >Quotation Discount</Typography>
                                            <Typography variant='h6' >-${Number(cartData["quotation-discount"] ?? "0")?.toString()?.substring(1)}</Typography>
                                        </Box> : null}
                                        <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                                            <Typography variant='h6' >Shipping</Typography>
                                            <Typography variant='h6' >{cartData?.shipping == "0.00" ? "Free" : `$${cartData?.shipping}`}</Typography>
                                        </Box>
                                        {
                                            cartData?.sale_tax
                                            ? <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                                                <Box isRow>
                                                    <Typography variant='h6' >Sales Tax </Typography>
                                                    <Typography variant='span' color='textNeutral'>(Sales tax is applicable for State)</Typography>
                                                </Box>
                                                <Typography variant='h6' >${cartData?.sale_tax ?? "00"}</Typography>
                                            </Box>
                                            : ""
                                        }
                                        <LineSepreter height={1} sx={{ marginTop: 32, }} />
                                        <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                                            <Typography variant='h6' font='bold'>Total</Typography>
                                            {/* <Typography variant='h6'>${(cartData?.items?.reduce((acc, item) => (acc + Number(item?.quantity* item?.price)), 0)).toFixed(2)}</Typography> */}
                                            <Typography variant='h6'>${Number(
                                                cartData?.items?.reduce((acc, item) => (acc + Number(item?.quantity * item?.price)), 0)
                                                + Number(cartData?.shipping ?? "00")
                                                + Number(cartData?.sale_tax ?? "00")
                                                - Number(cartData?.discount ?? "00")
                                                - (cartData.coupons ? Number(cartData.coupons?.reduce((acc, d) => acc + Number(d.amount), 0)) : 0)
                                                + (cartData["quotation-discount"] ? Number(cartData["quotation-discount"]) : 0)
                                            ).toFixed(2)}</Typography>
                                        </Box>

                                        <PrimaryBtn sx={{ marginTop: 24 }} handlePress={() => cartDataUpdate(cartData?.items)}>
                                            <Box isRow justify='center'>
                                                {
                                                    cartUpdatePending
                                                    ?
                                                        <ActivityIndicator size="small" color={"white"} style={{ width: 66, height: 15 }} /> 
                                                    :
                                                    <>
                                                        {/* <IconImage color='white'
                                                        width={20} height={20}
                                                        src={require("assets/icons/lock-check.png")} /> */}
                                                        <FontAwesome name={"cart-plus"} size={20} color={"white"}/>
                                                        <Typography font='bold' variant='h4' color='textTertiary'> Update Shopping Cart</Typography>
                                                    </>
                                                        // <Typography variant='h6' font='regular'>
                                                        // Update Shopping cart
                                                        // </Typography>
                                                }
                                            </Box>
                                        </PrimaryBtn>
                                    </Box>            
                                </View>
                            </BgCard>
                            )}
                            {/* view cart screen */}
                            {isCartEdit === true && (
                            <BgCard sx={{
                                marginTop:24,
                                borderRadius: 0,
                                padding: 16
                            }}>
                                <Box isRow justify='space-between' sx={{ paddingHorizontal: 1 }}>
                                        {/* <Box>
                                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                                <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                                            </TouchableOpacity>
                                        </Box> */}
                                    <Typography variant='h3' align='center' color='black' text="My Cart" font='bold' sx={{ flex: 1, marginRight: 1 }} />
                                    <TouchableOpacity onPress={()=>cartEditScreenhandle()}>
                                        {  isCartEdit === true && cartData?.items?.length >=1 && (
                                            <FontAwesome name="pencil-square-o" size={25} color={'#525151'} />
                                        )}
                                    </TouchableOpacity>
                                </Box>
                                
                                {/* <LineSepreter height={1} sx={{ marginTop: 16 }} /> */}
                                {isCartEdit === true &&  (
                                    // <Box isRow sx={{ margin: 20, flexDirection: "row", alignItems: "center", gap: 10}}>
                                    <Box isRow justify="space-evenly" sx={{ paddingHorizontal: 0 ,marginTop:25}}>
                                        <TouchableOpacity onPress={() => setIsCartEmptyModal(true)} style={{
                                            alignItems: "center",
                                            padding: 10,
                                            backgroundColor: Colors.white,
                                            borderWidth: 1,
                                            borderColor: Colors.inputBorderPrimary,
                                            borderRadius: 4 ,
                                            marginHorizontal: 10
                                            }}>
                                            {
                                                cartEmptyPending
                                                ?
                                                    <ActivityIndicator size="small" color={Colors.primary} style={{ width: 66, height: 15 }} /> 
                                                :
                                                    <Typography variant='h6' font='regular'>
                                                    Empty Cart
                                                    </Typography>
                                            }
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => setIsEmailCartModal(true)} style={{
                                            alignItems: "center",
                                            padding: 10, backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.inputBorderPrimary, borderRadius: 4,
                                            marginHorizontal: 10 
                                            }}>
                                            {
                                                cartEmailPending
                                                ?
                                                    <ActivityIndicator size="small" color={Colors.primary} style={{ width: 66, height: 15 }} /> 
                                                :
                                                    <Typography variant='h6' font='regular'>
                                                    Email Cart
                                                    </Typography>
                                            }
                                        </TouchableOpacity>
                                                                                
                                       { !isCustomer &&  <TouchableOpacity style={{ alignItems: "center", marginHorizontal: 10 }}>
                                            <PrimaryBtn isSubmitting={quotationRequestPending} label='Save as Quotation' sx={{ marginTop: 0,  padding: 10,width:160 }} handlePress={() => {
                                                //setIsModalOpen(true)
                                                quotationRequest()
                                            }}>
                                            </PrimaryBtn>
                                        </TouchableOpacity>}

                                    </Box>
                                    )}
                
                                <LineSepreter height={1} sx={{ marginTop: 16 }} />
                                {
                                    cartData?.items?.map((cart) => (
                                        Boolean(undoMap[cart?.cart_key])
                                    ?
                                    <TouchableOpacity key={cart?.product_id} onPress={() => undoCartItemHandler(cart?.cart_key)}>
                                        <Box isRow justify='center' sx={{ backgroundColor: Colors.primary, padding: 4, gap: 4, marginTop: 16 }}>
                                            <IconImage sx={{ tintColor: Colors.white, }} width={15} height={15} src={require("assets/icons/check-icon.png")} />
                                            <Typography variant='span' color='white'>
                                                "{cart?.name}" removed. Undo?
                                            </Typography>
                                        </Box>
                                    </TouchableOpacity>
                                    :
                                    <> 
                                    
                                        <Box key={cart?.cart_key}>
                                            <Box isRow justify='space-between'  items='flex-start' sx={{ marginTop: 24 }}>
                                                <Box>
                                                    <Image source={{ uri: cart?.thumbnail }} style={{
                                                        flex: 1,
                                                        minHeight: 80,
                                                        minWidth: 80,
                                                        alignItems: "center",
                                                        justifyContent: "center", objectFit: "contain"
                                                        }} />
                                                </Box>
                                                <Box sx={{ flex: 1, marginLeft:5 }}>
                                                    <TouchableOpacity onPress={()=>navigation.navigate({ name: "product-list", params: { id: cart?.cabinet_id } } as never)}>
                                                        <Typography variant='h6' font='regular'>{cart?.name} - {cart?.product_type}</Typography>
                                                    </TouchableOpacity>
                                            {
                                                cart?.variation_id ?
                                                    <>
                                                     <TouchableOpacity onPress={()=>navigation.navigate({ name: "product-list", params: { id: cart?.cabinet_id } } as never)}>
                                                        <Typography variant='h6' font='bold' sx={{ marginTop: 8 }}>{cart?.sku} -- {cart?.dimensions}</Typography>
                                                        </TouchableOpacity>
                                                        <Box isRow key={cart?.key} sx={{ marginTop: 8 }}>
                                                            <Typography variant='h5' color='textPrimary'> {cart?.price}</Typography>
                                                            <Typography variant='h5' color='textPrimary'> × {cart?.quantity}</Typography>
                                                        </Box>
                                                    </>
                                                    : 
                                                    <Box>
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
                                                        <Box isRow key={cart?.key} sx={{ marginTop: 8 }}>
                                                            <Typography variant='h5' color='textPrimary'> {cart?.price}</Typography>
                                                            <Typography variant='h5' color='textPrimary'> × {cart?.quantity}</Typography>
                                                        </Box>
                                                    </Box>
                                                    }                    
                                                </Box>
                                                <Box>          
                                                    <Typography variant='h6' font='bold' color='textPrimary'>${(Number(cart?.quantity) * Number(cart?.price)).toFixed(2)}</Typography>
                                                    <Box isRow sx={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 28 }}>
                                                        {/* <TextBtn
                                                            label='Removes'
                                                            handlePress={() => {
                                                                removeCartItemHandler(cart?.cart_key)
                                                            }}
                                                            isSubmitting={cartRemovePending}
                                                            selectedBtn={selectedBtn}
                                                            isSelected={cart?.cart_key}
                                                        /> */}
                                                        <TouchableOpacity onPress={() => removeCartItemHandler(cart?.cart_key)}>
                                                            <FontAwesome name="trash" size={18} color="red" />
                                                        </TouchableOpacity>
                                                    </Box>
                                                </Box>
                                            </Box>
                                            <LineSepreter height={1} sx={{ marginTop: 16, }} />
                                        </Box>
                                    </>
                                    ))
                                }


                                <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                                    <Typography variant='h6' >Sub Total</Typography>
                                    <Typography variant='h6' >${Number(cartData?.items?.reduce((acc, item) => (acc + Number(item?.quantity * item?.price)), 0)).toFixed(2)}</Typography>
                                </Box>
                                {
                                    cartData?.discount
                                        ? <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                                            <Typography variant='h6' >Discount</Typography>
                                            <Typography variant='h6' >-${cartData?.discount ? cartData?.discount : 0}</Typography>
                                        </Box>
                                        : ""
                                }


                                {cartData?.coupons && cartData?.coupons.length ? cartData.coupons?.map((coupon, ind) =>
                                    <Box isRow key={ind} justify='space-between' sx={{ marginTop: 8 }}>
                                        <Typography variant='h6' >Coupon : {coupon.code} </Typography>
                                        <Typography variant='h6' >${coupon.amount}</Typography>
                                    </Box>) : null}

                                {cartData["quotation-discount"] ? <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                                    <Typography variant='h6' >Quotation Discount</Typography>
                                    <Typography variant='h6' >-${Number(cartData["quotation-discount"] ?? "0")?.toString()?.substring(1)}</Typography>
                                </Box> : null}
                                <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                                    <Typography variant='h6' >Shipping</Typography>
                                    <Typography variant='h6' >{cartData?.shipping == "0.00" ? "Free" : `$${cartData?.shipping}`}</Typography>
                                </Box>

                                {
                                    cartData?.sale_tax
                                        ? <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                                            <Box isRow>
                                                <Typography variant='h6' >Sales Tax </Typography>
                                                <Typography variant='span' color='textNeutral'>(Sales tax is applicable for State)</Typography>
                                            </Box>
                                            <Typography variant='h6' >${cartData?.sale_tax ?? "00"}</Typography>
                                        </Box>
                                        : ""
                                }


                                <Typography variant='span' color='textPrimary' align='center' sx={{ marginTop: 16 }}>To make changes to your order click "Finalize Order"</Typography>

                                <LineSepreter height={1} sx={{ marginTop: 32, }} />
                                <Box isRow justify='space-between' sx={{ marginTop: 8 }} >
                                    <Typography variant='h6' font='bold'>Total</Typography>
                                    {/* <Typography variant='h6'>${(cartData?.items?.reduce((acc, item) => (acc + Number(item?.quantity* item?.price)), 0)).toFixed(2)}</Typography> */}
                                    <Typography variant='h6'>${Number(
                                        cartData?.items?.reduce((acc, item) => (acc + Number(item?.quantity * item?.price)), 0)
                                        + Number(cartData?.shipping ?? "00")
                                        + Number(cartData?.sale_tax ?? "00")
                                        - Number(cartData?.discount ?? "00")
                                        - (cartData.coupons ? Number(cartData.coupons?.reduce((acc, d) => acc + Number(d.amount), 0)) : 0)
                                        + (cartData["quotation-discount"] ? Number(cartData["quotation-discount"]) : 0)
                                    ).toFixed(2)}</Typography>
                                </Box>

                                <PrimaryBtn sx={{ marginTop: 24 }} handlePress={() => navigation.navigate({
                                    name: "billing-address",
                                    params: { isFromCart: true }
                                } as never)}>
                                    <Box isRow justify='center'>
                                        <IconImage color='white'
                                            width={20} height={20}
                                            src={require("assets/icons/lock-check.png")} />
                                        <Typography font='bold' variant='h4' color='textTertiary'> Finalize Order</Typography>
                                    </Box>
                                </PrimaryBtn>

                                {/* Continue shopping button */}
                                <TouchableOpacity onPress={() => 
                                // navigation.navigate('Products', { screen: 'product-sample' }) as never
                                navigation.navigate('product-sample' as never)
                                } style={{ 
                                    marginTop:11,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent:'center',
                                    gap: 4,
                                    padding: 8, 
                                    backgroundColor: Colors.white, 
                                    borderWidth: 1, 
                                    borderColor: Colors.btnPrimary, 
                                    borderRadius: 4
                                }}>
                                    <FontAwesome name={"cart-plus"} size={20} color={"#E74521"}/>
                                    <Typography variant='h4' font='bold'color='textPrimary'> Continue Shopping </Typography>
                                </TouchableOpacity>

                                <Typography variant='h6' font='regular' sx={{ marginTop: 12 }}>Have questions before you check out ? We are here to help.</Typography>
                                <Typography variant='h6' font='regular' sx={{ marginTop: 12 }} align='center'>CUSTOMER SERVICE</Typography>

                                <Box isRow justify='center' items='center' sx={{ marginTop: 12, gap: 6 }}>
                                    <IconImage width={21} height={21} src={require("assets/icons/phone.png")} />

                                    <TouchableOpacity onPress={() => Linking.openURL(`tel:${8885475573}`)}>
                                        <Typography variant='h6' font='bold' >888.5475.573</Typography>
                                    </TouchableOpacity>
                                </Box>
                            </BgCard>
                            )}
                        </ScrollView>

                        :
                        <BgCard sx={{
                            marginTop: 24,
                            borderBottomRightRadius: 0,
                            borderBottomLeftRadius: 0,
                            padding: 0,
                            flex: 1
                        }}>
                            <Box sx={{ marginTop: 16, flex: 0.5 }} >
                                <Image style={{
                                    flex: 1,
                                    height: 300,
                                    width: 300,
                                    margin: "auto",
                                    alignItems: "center",
                                    justifyContent: "center", objectFit: "contain"
                                }} source={require("../../assets/images/empty-cart.png")} />
                                <Box sx={{
                                    backgroundColor: Colors.primary,
                                    borderTopLeftRadius: 3, borderTopRightRadius: 3,
                                    padding: 1,
                                    marginHorizontal: 24
                                }}>
                                </Box>
                                <Box isRow justify='space-between' sx={{ backgroundColor: Colors.bgNeutral, padding: 16, gap: 16, marginHorizontal: 24 }}>
                                    <Typography align='center' sx={{ flexWrap: 'wrap', flex: 1 }} variant='h3'>Your cart is currently empty.</Typography>
                                </Box>
                                <Box sx={{flexDirection:'row',}}>
                                    <PrimaryBtn
                                        handlePress={() => { 
                                            // navigation.navigate('product-sample' as never)
                                            navigation.navigate('Products', { screen: 'product-sample' } as never)
                                        }}
                                        label='Return to shop'
                                        sx={{
                                            marginTop: 24,
                                            marginBottom: 24,
                                            margin: "auto"
                                        }}
                                    />
                                    <PrimaryBtn
                                        handlePress={() => navigation.navigate('Account', { screen: 'orders' } as never)}
                                        label='My Orders'
                                        sx={{
                                            marginTop: 24,
                                            marginBottom: 24,
                                            margin: "auto"
                                        }}
                                    />
                                </Box>
                            </Box>
                        </BgCard>


                }
            </Box>


            {/* Modal for Quotation */}
            <ModalView modalVisible={isModalOpen} setModalVisible={() => setIsModalOpen(false)}>
                <Box sx={styles.modalView}>
                    <Typography variant='h2' align='center' color='black' text="Cart Products Successfully Added To Quotation" font='bold' sx={{ flex: 1, marginRight: 24,marginTop:16 }} />
                    <PrimaryBtn label='VIEW QUOTATION'  isSubmitting={quotationRequestPending}loader={true} sx={{ marginBottom:28, paddingHorizontal: 16, padding: 8, width:"60%", height:39 }} handlePress={() =>quotationRequest()} />
                </Box>
            </ModalView>

            <ModalView modalVisible={isModal} setModalVisible={() => setIsModal(false)}>
                <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 }}>
                    Modification Options May Be Available
                </Typography>
                <Typography variant='h6' font='regular' align='center' sx={{ marginTop: 16, lineHeight: 20 }} >
                    If you need modifications, please contact your Account Manager with a list of the modifications needed for each cabinet, and they will be able to help you with your order. Thank you!
                </Typography>
            </ModalView>

            <ModalView modalVisible={isCartEmptyModal} setModalVisible={() => setIsCartEmptyModal(false)}>
                <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 }}>
                Are you sure you want to empty your cart?
                </Typography>
                <Box isRow justify='center' sx={{ width: "100%", gap: 16, marginTop: 24, marginBottom: 24 }}>
                    <PrimaryBtn handlePress={cartEmpty} sx={{ paddingVertical: 7 }}>
                        <Typography variant='h5' color='textTertiary' sx={{}}>
                            Confirm
                        </Typography>
                    </PrimaryBtn>
                    <SecondryBtn handlePress={() => setIsCartEmptyModal(false)}>
                        <Typography variant='h5' color='textPrimary' >
                            Cancel
                        </Typography>
                    </SecondryBtn>
                </Box>
            </ModalView>

            {/* <ModalView modalVisible={isEmailCartModal} setModalVisible={() => setIsEmailCartModal(false)}>
                <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 }}>
                    Are you sure want to email cart?
                </Typography>
                <Box isRow justify='center' sx={{ width: "100%", gap: 16, marginTop: 24, marginBottom: 24 }}>
                    <PrimaryBtn handlePress={cartEmail} sx={{ paddingVertical: 7 }}>
                        <Typography variant='h5' color='textTertiary' sx={{}}>
                            Confirm
                        </Typography>
                    </PrimaryBtn>
                    <SecondryBtn handlePress={() => setIsEmailCartModal(false)}>
                        <Typography variant='h5' color='textPrimary' >
                            Cancel
                        </Typography>
                    </SecondryBtn>
                </Box>
            </ModalView> */}
            <ShareCartModal
                visible={isEmailCartModal} setVisible={setIsEmailCartModal} module={'cart'} setmail={cartEmail}
            />
        </Box>

    )
}

export default MyCart

const styles = StyleSheet.create({
    modalView: {
        minWidth: 200,
        width: "100%",
        marginTop: 12,
        padding: 12,
        backgroundColor: Colors.white,
        backfaceVisibility: 'hidden',
        borderRadius: 8,
        alignItems: 'center',
        borderStyle: "solid",
        shadowRadius: 4,
        height:200
    },
})

// Previous design of edit cart 
{
    //    cartData?.items?.map((cart) => (
    //         Boolean(undoMap[cart?.cart_key])
    //             ?
    //             <TouchableOpacity key={cart?.product_id} onPress={() => undoCartItemHandler(cart?.cart_key)}>
    //                 <Box isRow justify='center' sx={{ backgroundColor: Colors.primary, padding: 4, gap: 4, marginTop: 16 }}>
    //                     <IconImage sx={{ tintColor: Colors.white, }} width={15} height={15} src={require("assets/icons/check-icon.png")} />
    //                     <Typography variant='span' color='white'>
    //                         "{cart?.name}" removed. Undo?
    //                     </Typography>
    //                 </Box>
    //             </TouchableOpacity>
    //             :
    //             <>                                                
    //             <Box key={cart?.product_id}>
    //                 <Box isRow justify='space-between' items='flex-start' sx={{ margin: 16 }}>

    //                     <Box>
    //                         <Typography variant='h4' font='medium' >{cart?.name} - {cart?.product_type}</Typography>
    //                         {
    //                             cart?.variation_id ?
    //                                 <Typography variant='h6' font='bold' sx={{ marginTop: 8 }}>{cart?.sku} -- {cart?.dimensions}</Typography>
    //                                 : <Box>
    //                                     <Typography variant='span' font='medium' sx={{ marginTop: 8 }} >Line #{cart?.sku}</Typography>

    //                                     <Box isRow items='center' sx={{ gap: 4, marginTop: 8 }}>
    //                                         <Typography variant='h6' font='bold' >Door Type:</Typography>

    //                                         <Typography variant='h6'>{cart?.door_type}</Typography>
    //                                     </Box>
    //                                     <Box isRow items='center' sx={{ gap: 4, marginTop: 8 }}>
    //                                         <Typography variant='h6' font='bold' >Shipping:</Typography>

    //                                         <Typography variant='h6'>{cart?.shipping}</Typography>
    //                                     </Box>
    //                                 </Box>
    //                         }
    //                     </Box>

    //                     <Box>
    //                         <Image source={{ uri: cart?.thumbnail }} style={{
    //                             flex: 1,
    //                             minHeight: 80,
    //                             minWidth: 80,
    //                             alignItems: "center",
    //                             justifyContent: "center", objectFit: "contain"
    //                             }} />
    //                     </Box>

    //                 </Box>
    //                 <LineSepreter height={1} sx={{ marginTop: 16 }} />
    //                 <Box isRow justify='space-between' sx={{ paddingHorizontal: 16, paddingVertical: 4 }}>
    //                     <Box isRow sx={{ gap: 4 }}>
    //                         {
    //                             cart?.variation_id
    //                                 ? <Box sx={{ marginTop: -14 }}>
    //                                     {/* <InputDropdown
    //                                         placeholder={cart?.quantity}
    //                                         isSmallDropdown
    //                                         handleChange={(e) => handleQuantityChange(e, cart?.cart_key)}
    //                                         // options={Array(50).fill(1).map((v, i) => ({ label: String(1 + i), value: String(1 + 1) }))
    //                                         options={[
    //                                             {
    //                                                 label: "1", value: "1"
    //                                             },
    //                                             {
    //                                                 label: "2", value: "2"
    //                                             },
    //                                             {
    //                                                 label: "3", value: "3"
    //                                             },
    //                                         ]} /> */}

    //                                     <InputField
    //                                         // placeholder={`${cart?.quantity}`}
    //                                         handleChange={(e) => handleQuantityChange(e, cart?.cart_key)}
    //                                         value={quantityMap[cart?.cart_key] ?? `${cart?.quantity}`}
    //                                         maxLength={5}
    //                                         sx={{
    //                                             height: 49,
    //                                             width: 60,
    //                                         }}
    //                                     />
    //                                 </Box>
    //                                 : <Typography variant='h6' color='textNeutral'>{cart?.quantity}</Typography>
    //                         }
    //                         <Typography variant='h6' color='textNeutral'>Unit Total:</Typography>
    //                         <Typography color='textNeutral'> | </Typography>

    //                         <TextBtn
    //                             label='Remove'
    //                             handlePress={() => {
    //                                 removeCartItemHandler(cart?.cart_key)
    //                             }}
    //                             isSubmitting={cartRemovePending}
    //                             selectedBtn={selectedBtn}
    //                             isSelected={cart?.cart_key}
    //                         />
    //                     </Box>
    //                     <TouchableOpacity onPress={() => setIsModal(!isModal)}>
    //                         <Typography variant='h6' color='textNeutral'>Modify</Typography>
    //                     </TouchableOpacity>
    //                     <Typography variant='h6' font='bold' color='primary'>${cart?.price}</Typography>
    //                 </Box>
    //                 <LineSepreter height={1} sx={{ marginTop: 8, marginBottom: 16 }} />
    //             </Box>
    //             </>
    //     ))
 }

// All Action button
{/* <Box isRow sx={{ margin: 20, flexWrap: 'wrap', gap: 16 }}>
    <TouchableOpacity onPress={() => setIsCartEmptyModal(true)} style={{ padding: 10, backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.inputBorderPrimary, borderRadius: 4 }}>
        

        {
            cartEmptyPending
                ?
                <ActivityIndicator size="small" color={Colors.primary} style={{ width: 66, height: 15 }} /> 
            :
                <Typography variant='h6' font='regular'>
                Empty Cart
                </Typography>
        }
    </TouchableOpacity>
    <TouchableOpacity onPress={() => setIsEmailCartModal(true)} style={{ padding: 10, backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.inputBorderPrimary, borderRadius: 4 }}>
        {
            cartEmailPending
                ?
                <ActivityIndicator size="small" color={Colors.primary} style={{ width: 66, height: 15 }} /> 
            :
                <Typography variant='h6' font='regular'>
                Email Cart
                </Typography>
        }
    </TouchableOpacity>
    <TouchableOpacity onPress={() => navigation.navigate('Products', { screen: 'product-sample' }) as never}>
        <Typography variant='h6' font='regular' sx={{ padding: 10, backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.inputBorderPrimary, borderRadius: 4 }}>
            Continue Shopping
        </Typography>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => cartUpdate(cartData?.items)} style={{ padding: 10, backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.inputBorderPrimary, borderRadius: 4 }}>
        

        {
            cartUpdatePending
                ?
                <ActivityIndicator size="small" color={Colors.primary} style={{ width: 66, height: 15 }} /> 
            :
            
                <Typography variant='h6' font='regular'>
                Update Shopping cart
                </Typography>
        }
    </TouchableOpacity>
    <TouchableOpacity >
        <PrimaryBtn isSubmitting={quotationRequestPending} label='Save as Quotation' sx={{ marginTop: 0, paddingHorizontal: 16, padding: 8 }} handlePress={() => {
            //setIsModalOpen(true)
            quotationRequest()
        }}>
        </PrimaryBtn>
    </TouchableOpacity>

</Box> */}
                       