import { ActivityIndicator, Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react'
import BgCard from 'components/card/bgCard'
import CollapsibleViewPlusMines from 'components/collapseView/collapsViewPlus'
import LineSepreter from 'components/sepreter/lineSepreter'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Typography from 'components/typography/typography'
import PrimaryBtn from 'components/button/primaryBtn'
import { emailCart, emailQuotation, finalizeQuotation } from 'httpApi/apiRequest'
import { useNavigation } from '@react-navigation/native'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { dateFromNow, monthDateYearFormate } from 'utils/dateUtil'
import Toast from 'react-native-simple-toast';
import RBSheet from 'react-native-raw-bottom-sheet'
import MyQuotation from './myQuotation'
import ShareCartModal from 'screens/appScreens/shareCartModal'
import Colors from 'constants/colors'
import FontAwesome from 'react-native-vector-icons/dist/FontAwesome';
const QuotationListCard = ({ list, ind, quotationItems, selectedQuetaion, selectedButton,
    onEditClick,
    // onOpen
}) => {
    
    const refRBSheetQuotationDetail = useRef();
    const navigation = useNavigation()
    const queryClient = useQueryClient()
    const [isEmailCartModal, setIsEmailCartModal] = useState(false);
    const[loading, setLoading] = useState(false)

    const { mutate: createFinalizeQuotation, isPending: createFinalizeQuotationPending } = useMutation({
        mutationFn: (quotationId) => finalizeQuotation({
            quotation_id: quotationId
        }),
        onSuccess: (data) => {
            if (data?.data?.success) {
                queryClient.invalidateQueries({ queryKey: ['myCart'] })
                Toast.show("Quotation finalized successfully", Toast.LONG);
                navigation.navigate('Cart', { screen: 'My Cart', initial: false } as never)
            }
        }

    })

    const { mutate: cartQuotation, isPending: cartEmailPending } = useMutation({
        mutationFn: (emails) => emailQuotation({
            email: emails,
            quotation_id: list?.id
            
        }),
        onMutate: () => {
            setIsEmailCartModal(false);
            setLoading(true)
        },
        onSuccess: (res) => {
            setLoading(false)
            Toast.show("Your email(s) has been sent", Toast.LONG);
        },
        onError: () => {
            setLoading(false)
            Toast.show("Something went wrong please try again later!", Toast.LONG);
        }
    })


    return (
        <Box>
            <BgCard key={ind} sx={{
                marginTop: 6,
                marginBottom: 2,
                marginHorizontal: 16,
                padding: 16,
            }}>

                <CollapsibleViewPlusMines
                    isOpen={ind === 0 ? true : false}
                    //  height={238}
                    height={255}
                    textVarian='h3'
                    iconText={monthDateYearFormate(list?.created_at)}
                    title={`Q_${list?.quotation_number}`}
                >

                    <LineSepreter height={1} sx={{ marginTop: 12 }} />

                    {/* <TouchableOpacity onPress={() => {
                        quotationItems(list.id, "Review Order")
                        onEditClick()
                        refRBSheetQuotationDetail?.current?.open()
                        // onOpen()
                    }}>
                        <Box isRow sx={{ marginTop: 4, gap: 12 }}>
                            <IconImage width={20} height={20} src={require("assets/icons/order-review.png")} />
                            <Typography variant='h6'>Review Order</Typography>
                        </Box>
                    </TouchableOpacity>


                    <LineSepreter height={1} sx={{ marginTop: 12 }} /> */}

                    <TouchableOpacity onPress={() => {
                        quotationItems(list.id)
                        onEditClick()
                        refRBSheetQuotationDetail?.current?.open()
                        // onOpen()
                    }}>
                        <Box isRow sx={{ marginTop: 4, gap: 12 }}>
                            <FontAwesome name="pencil-square-o" size={25} color={'#525151'} />
                            <Typography variant='h6'>Review/Edit Quotation</Typography>

                        </Box>
                    </TouchableOpacity>
                    
                    <LineSepreter height={1} sx={{ marginTop: 12 }} />

                    <TouchableOpacity onPress={() => {
                        
                      setIsEmailCartModal(true)
                    }}>
                        <Box isRow sx={{ marginTop: 4, gap: 12 }}>
                            {loading 
                                ?
                                <ActivityIndicator size="small" color={Colors.primary} style={{ width: 20, height: 20 }} />
                                :
                                <FontAwesome name="envelope-o" size={25} color={'#525151'} />
                               
                                
                            }
                            <Typography variant='h6'>Email Quotation</Typography>
                            
                        </Box>
                    </TouchableOpacity>
                    <LineSepreter height={1} sx={{ marginTop: 12 }} />

                    <Box items='flex-start' isRow sx={{  flexWrap: "wrap", marginVertical:16}}>
                        <Typography variant='span' font='bold'>Note: </Typography>
                      
                        <Typography variant='span' sx={{flex:1}}>{list?.notes}</Typography>
                    </Box>


                    <PrimaryBtn isSubmitting={createFinalizeQuotationPending} handlePress={() => {
                        createFinalizeQuotation(list?.id)
                        // navigation.navigate("billing-address" as never)
                    }} label='Finalize Quotation' 
                    sx={{ marginTop: 8 }} 
                    />
                </CollapsibleViewPlusMines>

            </BgCard>

            <ShareCartModal
                visible={isEmailCartModal} setVisible={setIsEmailCartModal} module={'quote'} setmail={cartQuotation}
            />
        </Box>
    )
}

export default QuotationListCard

const styles = StyleSheet.create({})