import { Alert, Button, Dimensions, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import BgCard from 'components/card/bgCard'
import Typography from 'components/typography/typography'
import InputField from 'components/input/inputField'
import PrimaryBtn from 'components/button/primaryBtn'
import Box from 'components/box/box'
import RBSheet from 'react-native-raw-bottom-sheet'
import IconImage from 'components/iconImage/iconImage'
import LineSepreter from 'components/sepreter/lineSepreter'
import MyQuotation from 'sections/myQuotation'
import InputDropdown from 'components/input/inputDropdown'
import CollapsibleViewPlusMines from 'components/collapseView/collapsViewPlus'
import { useNavigation } from '@react-navigation/native'
import { useQuery } from '@tanstack/react-query'
import { quotationItems, quotationList } from 'httpApi/apiRequest'
import QuotationListCard from 'sections/quotationListCard'
import Loader from 'sections/loader'
import Colors from 'constants/colors'
import SecondryBtn from 'components/button/secondryBtn'

const QuotationListing = () => {
    const navigation = useNavigation()
    const refRBSheetQuotationDetail = useRef();

    // const refRBSheetQuotation = useRef();
    const [selectedQuetaion, setSelectedQuetaion] = useState({})
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedButton, setSelectedButton] = useState()
    const [sorting, setSorting] = useState()


    const { data, isLoading, refetch, isFetching } = useQuery({
        queryKey: ["quotationList", sorting],
        queryFn: async () => (await quotationList({
            "sort_by_date": sorting
        }))?.data,
    })


    const quotationListData = data?.data?.list

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            refetch()
        });
        return unsubscribe;

    }, [])


    const getQuotationItem = (quotationId, typeOfButton) => {
        console.log("quotationId", quotationId)
        console.log("typeOfButton", typeOfButton)
        const d = quotationListData?.find((qu) => (qu.id == quotationId))
        setSelectedQuetaion(d)
        setSelectedButton(typeOfButton)
        // refRBSheetQuotation.current.open()
        // const {data} = quotationItems()
        console.log("quotationItems", data)
    }


    if (isFetching) {
        return (<Loader />)
    }

    return (
        <Box sx={{ flex: 1 }}>
            {
                quotationListData?.length ?
                    <ScrollView>

                       

                        <Box>
                            <BgCard sx={{ margin: 16 }}>
                            <Box isRow justify='space-between' sx={{ padding: 1,marginBottom:8 }}>
                                <Box>
                                    <TouchableOpacity onPress={() => navigation.goBack()}>
                                        <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                                    </TouchableOpacity>
                                </Box>
                                <Typography variant='h3' align='center' font='bold' text='My Quotations' sx={{ flex: 1, marginRight: 24 }} />
                            </Box>
                            <LineSepreter height={1} />

                                <InputDropdown
                                    label='Sort' options={[
                                        { label: "Ascending Order", value: "ASC" },
                                        { label: "Descending Order", value: "DESC" },
                                    ]}
                                    handleChange={(e) => setSorting(e)}
                                    placeholder='Sort By Date'
                                    textFont='bold'
                                    placeholderColor="black"
                                    value={[
                                        { label: "Ascending Order", value: "ASC" },
                                        { label: "Descending Order", value: "DESC" },
                                    ].find(d => d.value == sorting)?.label ?? ""}
                                />
                            </BgCard>

                            <Box>
                                {
                                    quotationListData?.map((list, ind) => (
                                        <QuotationListCard
                                            key={ind}
                                            list={list}
                                            ind={ind}
                                            quotationItems={getQuotationItem}
                                            selectedQuetaion={selectedQuetaion}
                                            selectedButton={selectedButton}
                                            // onEditClick={() => refRBSheetQuotationDetail?.current?.open()}
                                            onEditClick={() => setModalVisible(true)}
                                        // onOpen={() => refRBSheetQuotation?.current?.open()}
                                        />
                                    ))
                                }
                            </Box>
                        </Box>
                    </ScrollView>
                    :
                    <BgCard sx={{
                        marginTop: 24,
                        borderBottomRightRadius: 0,
                        borderBottomLeftRadius: 0,
                        flex: 1
                    }}>
                        <Box sx={{ flex: 1 }}>
                            <Box isRow justify='space-between' >
                                <Box>
                                    <TouchableOpacity onPress={() => navigation.goBack()}>
                                        <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                                    </TouchableOpacity>
                                </Box>
                                <Typography variant='h3' align='center' color='black' font='bold' text='My Quotations' sx={{ flex: 1, marginRight: 24 }} />
                            </Box>
                            <LineSepreter height={1} sx={{ marginTop: 16 }} />

                            <Box isRow sx={{marginTop: 8, gap: 6, backgroundColor: Colors.primary, padding: 12 }} >
                                <IconImage width={24} height={24} color='white' src={require("assets/icons/check-icon.png")} />
                                <Typography sx={{ flexWrap: 'wrap', flex: 1 }} variant='h5' color='textTertiary'>There are no quotations created yet.</Typography>
                                <Box sx={{ marginLeft: "auto" }}>
                                    <SecondryBtn handlePress={() => navigation.navigate("Cart" as never)} >
                                        <Typography variant='h5'>Go to cart</Typography>
                                    </SecondryBtn>
                                </Box>
                            </Box>
                        </Box>
                    </BgCard>


            }
          

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    // Alert.alert('Modal has been closed.');
                    setModalVisible(!modalVisible);
                }}
            >
                <Box
                    sx={{
                        flex: 1,
                        backgroundColor: "rgba(52, 52, 52, 0.6)",
                        borderStyle: "solid",
                    }}>
                    <BgCard sx={{
                        marginTop: 64,
                        padding: 0,
                        flex: 1,
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                    }}>
                        <MyQuotation
                            selectedQuetaion={selectedQuetaion}
                            selectedButton={selectedButton}
                            // getQuotationItem={getQuotationItem}
                            onClose={() => setModalVisible(!modalVisible)}
                        />
                    </BgCard>
                </Box>
            </Modal>
        </Box>
    )
}

export default QuotationListing

const styles = StyleSheet.create({})