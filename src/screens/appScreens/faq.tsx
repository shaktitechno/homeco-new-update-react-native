import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import BgCard from 'components/card/bgCard'
import Typography from 'components/typography/typography'
import { useQuery } from '@tanstack/react-query'
import { faqList } from 'httpApi/apiRequest'
import FaqListCard from 'sections/faqListCard'
import Box from 'components/box/box'
import CollapsibleViewPlusMines from 'components/collapseView/collapsViewPlus'
import LineSepreter from 'components/sepreter/lineSepreter'
import Loader from 'sections/loader'
import { useNavigation } from '@react-navigation/native'
import Colors from 'constants/colors'
import IconImage from 'components/iconImage/iconImage'


const Faq = () => {
    const navigation = useNavigation()
    const { data, isLoading } = useQuery({
        queryKey: ["faqList"],
        queryFn: async () => (await faqList())?.data,
    })
    const faqListData = data?.data?.items
   // console.log("faq :", faqListData)

    if (isLoading) {
        return (<Loader />)
    }
    return (
        <ScrollView>
            
            <BgCard sx={{
                marginTop: 24,
                borderBottomRightRadius: 0,
                borderBottomLeftRadius: 0,
            }}>
                <Box>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                </TouchableOpacity>
            </Box>
                <Image style={{
                    flex: 1,
                    // minHeight: 80,
                    // minWidth: 80,
                    height: 150,
                    width: 150,
                    margin: "auto",
                    alignItems: "center",
                    justifyContent: "center", objectFit: "contain"
                }} source={require("../../assets/images/flat-color-icons--faq-2.png")} />

                {
                    faqListData?.map((faq, index) => (
                        <Box key={index}>
                            <Typography variant='h1' font='bold' sx={{ marginHorizontal: 16, marginTop: 24 }}>
                                {faq?.main_heading}
                            </Typography>
                            {
                                faq?.faq_sub_items?.map((subItem, ind) => (
                                    <FaqListCard
                                        key={ind}
                                        faqlist={subItem}
                                        ind={ind}
                                    />
                                ))
                            }
                        </Box>
                    ))
                }
            </BgCard>
        </ScrollView>
    )
}

export default Faq

const styles = StyleSheet.create({})