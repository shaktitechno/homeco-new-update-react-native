import { ActivityIndicator, Image, FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View, Platform, KeyboardAvoidingView } from 'react-native'
import React, { useEffect, useState } from 'react'
import Box from 'components/box/box'
import Typography from 'components/typography/typography'
import IconImage from 'components/iconImage/iconImage'
import LineSepreter from 'components/sepreter/lineSepreter'
import PrimaryBtn from 'components/button/primaryBtn'
import Colors from 'constants/colors'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { finalizeQuotation, quotationDelete, quotationItemDelete, quotationItems, updateQuotation } from 'httpApi/apiRequest'
import Loader from './loader'
import { forwardSlasDateFormate } from 'utils/dateUtil'
import Toast from 'react-native-simple-toast';
import InputDropdown from 'components/input/inputDropdown'
import InputField from 'components/input/inputField'
import SecondryBtn from 'components/button/secondryBtn'
import ModalView from 'components/modal/modal'
import { useNavigation } from '@react-navigation/native'
import FontAwesome from 'react-native-vector-icons/dist/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/dist/MaterialCommunityIcons';
import {Keyboard} from 'react-native';

const MyQuotation = ({ onClose,

    // getQuotationItem,
    selectedQuetaion, selectedButton }) => {
    const queryClient = useQueryClient()
    const [selectedBtn, setSelectedBtn] = useState('');
    const [quantityMap, setQuantityMap] = useState({})
    const [edit, setEdit] = useState(false);
    const [isCartModal, setIsCartModal] = useState(false);
    const [isDeleteModal, setIsDeleteModal] = useState(false);
    const navigation = useNavigation()
    const [editQuotation, setEditQuotation] = useState(false);
   // console.log("quantityMap______________", quantityMap)
    const [quotationDetail, setQuotationDetail] = useState(null);
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);
    const [isModal, setIsModal] = useState(false)
    const [isModalImage , setIsModalImage ] = useState(null)

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
          'keyboardDidShow',
          () => {
            console.log("IOS keyboard are opennnnnn",true);
            setKeyboardVisible(true);
          },
        );
        const keyboardDidHideListener = Keyboard.addListener(
          'keyboardDidHide',
          () => {
            setKeyboardVisible(false);
          },
        );
    
        return () => {
          keyboardDidHideListener.remove();
          keyboardDidShowListener.remove();
        };
      }, []);


    const { status, refetch, data:reFetchdata  } = useQuery({
        enabled: Boolean(selectedQuetaion?.id),
        queryKey: ["quotationItem", selectedQuetaion?.id],
        queryFn: async () => {
           setIsLoadingData(true);
          const response = await quotationItems({
            quotation_id: selectedQuetaion?.id
          });
          if(response?.data?.success == true){
              console.log("refetchrefetch rest :", response.data);
              setQuotationDetail(response.data);
              setIsLoadingData(false);
              return response.data;
          }      
        },
      });

//    console.log("quotationDetail@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@", JSON.stringify(quotationDetail, null, 2));


    const { mutate: deleteQuotation, isPending: deleteQuotationPending } = useMutation({
        mutationFn: () => quotationDelete({
            quotation_id: selectedQuetaion?.id
        }),
        onMutate: () => {
            setIsDeleteModal(false);
        },
        onSuccess: () => {
            refetch()
            onClose()
            queryClient.invalidateQueries({ queryKey: ['quotationList'] })
            Toast.show("Quotation has been deleted successfully", Toast.LONG);
        }
    })


    const { mutate: quotationFinalize, isPending: quotationFinalizePending, } = useMutation({
        mutationFn: () => finalizeQuotation({
            quotation_id: selectedQuetaion?.id
        }),
        onMutate: () => {
            setIsCartModal(false);
        },
        onSuccess: (data) => {
            if (data?.data?.success) {
                refetch()
                onClose()
                queryClient.invalidateQueries({ queryKey: ['myCart'] })
                Toast.show("Quotation finalized successfully", Toast.LONG);
                navigation.navigate('Cart', { screen: 'My Cart' } as never)
            }
        }
    })

    const [isLoadingData, setIsLoadingData] = useState(false);

    const deleteQuotationItem = async (quotationId: string, itemId: string) => {
        // setIsLoadingData(true);
    
        await quotationItemDelete({
            "item_id": itemId,
            "quotation_id": quotationId
        })
        .then((res) => {
            Toast.show(res.data?.message, Toast.LONG);       
            if (res?.data?.success) {
                // Find the item being deleted
                const quotationActualData = quotationDetail?.data?.items.find((item: any) => item?.id === itemId);
                
                if (!quotationActualData) return;
    
                const { price, quantity } = quotationActualData;
                const itemTotalPrice = price * parseInt(quantity, 10); // Calculate price based on quantity
                
                // Calculate new total price after deletion
                let finalTotalPrice = quotationDetail?.data?.total - itemTotalPrice;
                finalTotalPrice = Math.max(finalTotalPrice, 0); // Ensure total never goes negative
    
                // Remove the deleted item from the list
                const updatedItems = quotationDetail?.data?.items?.filter((item: any) => item.id !== itemId);
    
                setQuotationDetail((prevState: any) => ({
                    ...prevState,
                    data: {
                        ...prevState.data,
                        total: finalTotalPrice, // Update total correctly
                        items: updatedItems,
                    }
                }));
            }
        })
        .catch((error) => {
            console.log("quotationItemDelete error:", error);
        })
        .finally(() => {
            setSelectedBtn("");
            setIsLoadingData(false);
        });
    
        // If only one item was left and is deleted, invalidate query and close modal
        if (quotationDetail?.data?.items?.length === 1) {
            queryClient.invalidateQueries({ queryKey: ['quotationList'] });
            onClose();
        }
    };
    

    const { mutate: quotationUpdate, isPending: quotationUpdatePending } = useMutation({
        mutationFn: (item) => {
            return  updateQuotation(
                {
                    quotation: item.map((data:any) => ({
                        item_id: data?.id,
                        qty: data?.quantity
                    })),
                    action: "update_quotation_items",
                    quotation_id: selectedQuetaion?.id
                }
            )
        },
        onSuccess: (data) => {
            refetch().then(
                onClose()
            )
            if (data?.data?.success) {
                Toast.show("Quotation has been updated successfully", Toast.LONG);
            }

        }
    })

    const handleQuantityChange = (e: string, id: string, item: any) => {
        console.log("quantity :", e);
        console.log("id :", id);
        console.log("item :", item);
        console.log("quotationDetail :", quotationDetail, '-----Actual Total----', quotationDetail?.data?.total);
        // parseInt(e) <0 e =1

        if (e !== "") {
            const newQuantity = parseInt(e) || 1;
            const discount = parseInt(quotationDetail?.data?.discount || "0", 10);
    
            // Update item quantity and calculate new total dynamically
            const updatedItems = quotationDetail?.data?.items.map((i: any) =>
                i.id === id ? { ...i, quantity: String(newQuantity) } : i
            );
    
            // Recalculate total dynamically
            const newTotal = updatedItems.reduce((acc: number, i: any) =>
                acc + (parseInt(i.quantity) || 0) * (i.price || 0),
                0
            ) - discount;
            
            if (newTotal < 0) {
                Toast.show(`Sub-Total should not be less than the quotation discount.`, Toast.LONG)
                setQuantityMap(q => {
                    const isValid = /^[1-9]\d*$/gm.test(item?.quantity) || !e;
                    return {
                        ...q,
                        count: Math.random(),
                        [id]: isValid ? item?.quantity : (q[id] ? q[id] : "1"),
                    };
                });
                return;
            }
            setQuotationDetail((prevState: any) => ({
                ...prevState,
                data: {
                    ...prevState.data,
                    total: newTotal, // Update total dynamically
                    items: updatedItems, // Update item quantities
                },
            }));
        }
    
        setQuantityMap(q => {
            const isValid = /^[1-9]\d*$/gm.test(e) || !e;
            return {
                ...q,
                count: Math.random(),
                [id]: isValid ? e : (q[id] ? q[id] : "1"),
            };
        });
    };
    
    useEffect(()=>{
        console.log("--useEffect--",status)
        if(quotationDetail == null){
            refetch()
        }
    },[])

    useEffect(() => {
        console.log("--useEffect2--",quotationDetail)
        if (quotationDetail !=null&& isLoadingData) {
            setIsLoadingData(false)
        }
    }, [quotationDetail])
    // if (isLoading) {
    //     return (<Loader />)
    // }

    const subTotal = () => {

        let total:any = Number(quotationDetail?.data?.items?.reduce((acc, item) => acc + (Number(item?.quantity) * Number(item?.price)), 0)).toFixed(2);
        console.log("total L", total)   
        // console.log("quotationDetail L",JSON.stringify(quotationDetail))
        if (!isNaN(total)) {
            // if (quotationDetail?.data?.discount != null) {
            //     total = total - quotationDetail?.data?.discount;
            // }
            return total;
        }
        
        return "00.00"; // Return as string to maintain format
    }

    console.log("----quotationDetail---",quotationDetail?.data?.items[0])
    return (
        <KeyboardAvoidingView
        style={{flex:1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            
            <Box isRow sx={{ marginTop: 15, paddingLeft:15, paddingRight:15}}>
                <Typography variant='h3' font='bold'>My Quotation</Typography>
                <TouchableOpacity style={{ marginLeft: "auto" }} onPress={onClose}>
                   
                    <IconImage width={24} height={24} sx={{ marginLeft: "auto" }} src={require("assets/icons/cross-icon.png")} />
                </TouchableOpacity>
            </Box>
            <LineSepreter height={1} sx={{ marginTop: 10,  marginLeft:15, marginRight:15}} />
            <Box isRow justify='space-between' sx={{ marginTop: 8 , paddingLeft:15, paddingRight:15}}>
                <Box isRow sx={{ gap: 16 }}>
                    <Typography variant='h6' color="textNeutral">Created on: {forwardSlasDateFormate(selectedQuetaion?.created_at)}</Typography>
                    <Typography color='textNeutral'> | </Typography>
                </Box>
                <Box isRow sx={{ gap: 16 }}>
                    {
                        <TouchableOpacity onPress={() => setEditQuotation(prev => !prev)}>
                            {editQuotation 

                            ?
                                <FontAwesome name="eye" size={25} color={'#525151'} />
                            :
                            
                                <FontAwesome name="pencil-square-o" size={25} color={'#525151'} />

                            }
                           
                          
                            {/* <IconImage width={24} height={24} src={require("assets/icons/edit-icon.png")} /> */}
                        </TouchableOpacity>
                    }

                    <TouchableOpacity onPress={() => setIsCartModal(true)}>
                        <FontAwesome name="shopping-cart" size={ 25 } color="#525151"/>
                        {/* <IconImage isSubmitting={quotationFinalizePending} width={24} height={24} src={require("assets/icons/cart-nav.png")} /> */}
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setIsDeleteModal(true)}>
                        <FontAwesome name="trash" size={ 25 } color="#525151"/>
                        {/* <IconImage isSubmitting={deleteQuotationPending} width={24} height={24} src={require("assets/icons/delete-icon.png")} /> */}
                    </TouchableOpacity>
                </Box>
               
            </Box>
            <LineSepreter height={1} sx={{ marginTop: 12 }} />
            <ScrollView>
                <Box>
                    <Box sx={{ paddingLeft: 15, paddingRight: 15 }}>
                        {status !=="success"|| isLoadingData
                            ?
                            <Box isRow justify='center' sx={{ height: 100 }}>
                                {!editQuotation &&
                                    <ActivityIndicator size={'large'} color={Colors.primary} />
                                }
                                
                            </Box>
                            :
                            <Box>
                                {!editQuotation
                                
                                    ?
                                    <>
                                       
                                        <Typography variant='h5' color='textNeutral' sx={{ marginTop: 16 }}>Q_{selectedQuetaion?.quotation_number}</Typography>

                                        <Box>
                                            <FlatList
                                            style={{ flex: 1, flexGrow: 1, }}
                                            nestedScrollEnabled={true}
                                            // contentContainerStyle={{flex:1}}
                                            contentContainerStyle={{
                                                flexGrow: 1,
                                            }}
                                            data={quotationDetail?.data?.items}
                                            renderItem={({ item }) => (
                                                <Box isRow justify='space-between' sx={{ marginTop: 16 }}>
                                                    <Box key={item?.product_name} isRow sx={{ gap: 16, }}>
                                                        <Box isRow sx={{ gap: 16 }}>
                                                                <TouchableOpacity onPress={() => { setIsModal(true), setIsModalImage(item?.product_image) }}>
                                                                <Image style={{ height: 45, width: 36 }} source={{ uri: item?.product_image }} />
                                                                </TouchableOpacity>
                                                                <View style={{flexDirection:'column'}}>
                                                                    <Typography variant='h6'>{item?.product_name}</Typography>
                                                                    <Typography variant='h6'  sx={{color: 'red',marginTop:2 }}>{item?.price} x {item?.quantity}</Typography>
                                                                </View>
                                                                {/*  style={{ color: 'red', fontSize: 12, textAlign: 'center' }} */}
                                                        </Box>
                                                    </Box>
                                                    <Typography variant='h5' font='bold' color='textPrimary'>${Number(Number(item?.price) * Number(item?.quantity)).toFixed(2)}</Typography>
                                                </Box>
                                            )}
                                            />
                                        </Box>
                                    </>
                                    :
                                    <>
                                    <Typography variant='h5' color='textNeutral' sx={{ marginTop: 16 }}>Q_{selectedQuetaion?.quotation_number}</Typography>
                                        <Box>
                                            <FlatList
                                                style={{ flex: 1,}}
                                                nestedScrollEnabled={true}
                                                // contentContainerStyle={{flex:1}}
                                                contentContainerStyle={{
                                                    flexGrow: 1,
                                                }}
                                                data={quotationDetail?.data?.items}
                                                renderItem={({ item }) => (
                                                    <Box key={item?.id} >
                                                        <Box isRow justify='space-between' sx={{ marginTop: 16 }}>
                                                            <Box isRow sx={{ gap: 16 }}>
                                                                <TouchableOpacity onPress={() => { setIsModal(true), setIsModalImage(item?.product_image) }}>
                                                                <Image style={{ height: 45, width: 36 }} source={{ uri: item?.product_image }} />
                                                                </TouchableOpacity>
                                                                <View style={{flexDirection:'column'}}>
                                                                    <Typography variant='h6'>{item?.product_name}</Typography>
                                                                    <Typography variant='h6'  sx={{color: 'red',marginTop:2 }}>{item?.price} x {item?.quantity}</Typography>
                                                                </View>
                                                                {/*  style={{ color: 'red', fontSize: 12, textAlign: 'center' }} */}
                                                            </Box>
                                                            <Box isRow justify='space-between' sx={{ gap: 16 }}>
                                                                {
                                                                    item.variation_id == "0"
                                                                        ? <Box isRow justify='space-between' sx={{ borderWidth: 1, borderColor: Colors.inputBorderPrimary, borderRadius: 2, paddingHorizontal: 24, paddingVertical: 6 }}>
                                                                            <Typography color='neutral'>{item?.quantity}</Typography>
                                                                            
                                                                        </Box>
                                                                        : <Box sx={{ marginTop: -16 }}>
                                                                            

                                                                            <InputField
                                                                                handleChange={(e) => handleQuantityChange(e, item?.id,item)}
                                                                                value={quantityMap[item?.id] ?? `${item?.quantity}`}
                                                                                maxLength={5}
                                                                                sx={{
                                                                                    height: 49,
                                                                                    width: 60,
                                                                                }}
                                                                                keyboardType={Platform.OS === 'ios' ? "number-pad" : "numeric"}
                                                                            />

                                                                        </Box>
                                                                }

                                                                <Box>
                                                                    {
                                                                        selectedButton == "Review Order"
                                                                            ? ""
                                                                            : <TouchableOpacity onPress={() => {
                                                                                if (!isLoadingData) {
                                                                                    deleteQuotationItem(item.quotation_id, item.id)
                                                                                    setSelectedBtn(item?.id)
                                                                                }
                                                                            }}>
                                                                                {/* <Typography variant='h6' color='textPrimary'>Remove</Typography> */}
                                                                                {selectedBtn == item?.id
                                                                                    ? <Box isRow justify='center' sx={{ width: "25%" }}><ActivityIndicator size="small" color={Colors.primary} /></Box>
                                                                                    : <Typography variant='h6' color='textPrimary'>Remove</Typography>
                                                                                }
                                                                            </TouchableOpacity>
                                                                    }
                                                                    {
                                                                        edit
                                                                            ?
                                                                            <TouchableOpacity onPress={() => {
                                                                                if (!isLoadingData) {
                                                                                    deleteQuotationItem(item.quotation_id, item.id)
                                                                                    setSelectedBtn(item?.id)       
                                                                                }
                                                                            }}>
                                                                                {selectedBtn == item?.id
                                                                                    ? <Box isRow justify='center' sx={{ width: "25%" }}><ActivityIndicator size="small" color={Colors.primary} /></Box>
                                                                                    : <Typography variant='h6' color='textPrimary'>Remove</Typography>
                                                                                }
                                                                            </TouchableOpacity>
                                                                            : ""
                                                                    }
                                                                </Box>
                                                            </Box>

                                                        </Box>
                                                       
                                                    </Box>
                                                )
                                                } />
                                        </Box>
                                    
                                        
                                    </>

                                }
                            
                                
                            
                            </Box>
                        }
                       
                    </Box>

                    <ModalView modalVisible={isCartModal} setModalVisible={() => setIsCartModal(false)}>
                        <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 }}>
                            All your cart items will overwrite.
                        </Typography>
                        <Box isRow justify='center' sx={{ width: "100%", gap: 16, marginTop: 24, marginBottom: 24 }}>
                            <PrimaryBtn handlePress={quotationFinalize} sx={{ paddingVertical: 7 }}>
                                <Typography variant='h5' color='textTertiary' sx={{}}>
                                    Confirm
                                </Typography>
                            </PrimaryBtn>
                            <SecondryBtn handlePress={() => setIsCartModal(false)}>
                                <Typography variant='h5' color='textPrimary' >
                                    Cancel
                                </Typography>
                            </SecondryBtn>
                        </Box>
                    </ModalView>
                    <ModalView modalVisible={isDeleteModal} setModalVisible={() => setIsDeleteModal(false)}>
                        <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 }}>
                        Are you sure you want to delete the quotation?
                        </Typography>
                        <Box isRow justify='center' sx={{ width: "100%", gap: 16, marginTop: 24, marginBottom: 24 }}>
                            <PrimaryBtn handlePress={deleteQuotation} sx={{ paddingVertical: 7 }}>
                                <Typography variant='h5' color='textTertiary' sx={{}}>
                                    Confirm
                                </Typography>
                            </PrimaryBtn>
                            <SecondryBtn handlePress={() => setIsDeleteModal(false)}>
                                <Typography variant='h5' color='textPrimary' >
                                    Cancel
                                </Typography>
                            </SecondryBtn>
                        </Box>
                    </ModalView>
                </Box>
            </ScrollView>

            <Box sx={{ paddingLeft: 15, paddingRight: 15, marginBottom: Platform.OS == 'ios' ? 40 :15 }}>
                <LineSepreter height={1}/>
                <Box>
                        {quotationDetail && quotationDetail?.data?.items?.length > 0 && (
                        <Box isRow justify="space-between" sx={{ marginTop: 8 }}>
                            <Typography variant="h5">Sub Total</Typography>
                            <Typography variant="h5">${subTotal()}</Typography>
                        </Box>
                        )}
                    {
                        Number(quotationDetail?.data?.discount) == 0
                            ? null
                            : Number(quotationDetail?.data?.discount) > 0 && 
                                <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                                    <Typography variant='h6' >Quotation Discount</Typography>
                                    <Typography variant='h6' >-${quotationDetail?.data?.discount ?? "00"}</Typography>
                                </Box>
                    }

                {quotationDetail && quotationDetail?.data?.items?.length > 0 && (
                    <Box isRow justify='space-between' sx={{ marginTop: 8 }}>
                        <Typography variant='h4' font='bold'>Total</Typography>
                        <Typography variant='h4' font='bold'>${(quotationDetail?.data?.total ?? 0)?.toFixed(2)}</Typography>
                    </Box>
                )}
                </Box>
                {editQuotation &&
                     <PrimaryBtn isSubmitting={quotationUpdatePending} handlePress={() => quotationUpdate(quotationDetail?.data?.items)} label='Edit Quotation'
                     sx={{
                         // marginTop: 32,
                         marginBottom: Platform.OS == 'ios' && isKeyboardVisible ? 32:0,
                         marginTop: 32,
                     }}
                 />
                }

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
               
            </Box>

        </KeyboardAvoidingView>
    )
}

export default MyQuotation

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
})