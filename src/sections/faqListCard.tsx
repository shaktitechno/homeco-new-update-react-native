import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import BgCard from 'components/card/bgCard'
import CollapsibleViewPlusMines from 'components/collapseView/collapsViewPlus'
import LineSepreter from 'components/sepreter/lineSepreter'
import Box from 'components/box/box'
import Typography from 'components/typography/typography'
import WebView from 'react-native-webview'
import { useNavigation } from '@react-navigation/native'

const FaqListCard = ({ faqlist, ind, }) => {
    const navigation = useNavigation()
    faqlist.answer_content = faqlist?.answer_content.replace(/<\/?p>/g, "");
    const calcLength = (contntLength = 360) => {
        // return  contntLength * 0.64 + 35;
        if (contntLength < 100) {
            return contntLength * 0.64 + 35
        }
        else if (contntLength < 140) {
            return contntLength * 0.66 + 40
        }
        else if (contntLength < 160) {
            return contntLength * 0.60 + 40
        }
        else if (contntLength < 200) {
            return contntLength * 0.62 + 40
        }
        else if (contntLength < 220) {
            return contntLength * 0.54 + 40
        }
        else if (contntLength < 260) {
            return contntLength * 0.58 + 40
        }
        else if (contntLength < 300) {
            return contntLength * 0.56 + 40
        }
        else if (contntLength < 360) {
            return contntLength * 0.56 + 40
        }
        else if (contntLength < 400) {
            return contntLength * 0.56 + 40
        }
        else if (contntLength < 500) {
            return contntLength * 0.52 + 40
        }
        else if (contntLength < 510) {
            return contntLength * 0.56 + 40
        }
        else if (contntLength < 520) {
            return contntLength * 0.50 + 40
        }
        else if (contntLength < 600) {
            return contntLength * 0.56 + 40
        }
        else if (contntLength < 800) {
            return contntLength * 0.56 + 40
        }
        else if (contntLength < 900) {
            return contntLength * 0.52 + 40
        }
        else if (contntLength < 1200) {
            return contntLength * 0.53 + 40
        }
        return contntLength * 0.52 + 35
    }
    console.log("faqlist?.answer_content :",faqlist?.answer_content)
    return (
        <BgCard key={ind} sx={{
            marginTop: 24,
            marginHorizontal: 16,
            padding: 16,
        }}>

            <CollapsibleViewPlusMines
                isOpen={ind === 0 ? true : false}
                // height={(faqlist?.answer_content?.length?? 360)* 0.61+20}
                height={(calcLength(faqlist?.answer_content?.length ?? 360))}
                // height={190}
                textVarian='h3'
                // iconText="asdf"
                title={faqlist?.question_heading}
            >

                <LineSepreter height={1} sx={{ marginTop: 12 }} />

                
                <Typography variant='h4'>{faqlist?.answer_content}</Typography>

            </CollapsibleViewPlusMines>
        </BgCard>
    )
}

export default FaqListCard

const styles = StyleSheet.create({})