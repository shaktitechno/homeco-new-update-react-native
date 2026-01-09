import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Typography from 'components/typography/typography'
import Colors from 'constants/colors'
import IconImage from 'components/iconImage/iconImage'
import BgCard from 'components/card/bgCard'
import InputField from 'components/input/inputField'
import PrimaryBtn from 'components/button/primaryBtn'
import SecondryBtn from 'components/button/secondryBtn'

const SaveProject = () => {
    return (
        <ScrollView>
            <View style={{ margin: 16, marginTop: 26 }}>

                <View style={styles.container}>
                    <IconImage sx={{
                        tintColor: Colors.white,
                        marginRight: 4,
                        backgroundColor: Colors.primary,
                        padding: 8,
                        borderRadius: 50,
                    }} width={24} height={24} src={require("assets/icons/shop.png")} />
                    <Typography variant='h5' color='black' text='Account dashboard' />
                    <IconImage sx={{ tintColor: Colors.primary, marginLeft: "auto" }} width={24} height={24} src={require("assets/icons/shop.png")} />
                </View>
                <BgCard sx={{
                    marginTop: 24
                }}>
                    <IconImage sx={{ tintColor: Colors.primary, marginHorizontal: "auto", marginTop: 16 }}
                        width={84} height={84}
                        src={require("assets/icons/shop.png")} />

                    <Typography variant='h3' color='black' align='center' sx={{ marginHorizontal: 32, marginTop: 16 }} >
                        would you like to save this to your project?
                    </Typography>
                    <InputField label='' placeholder='Project Name *' sx={{ marginTop: 32 }} />
                    <PrimaryBtn label='Save to my projects' sx={{ marginTop: 38 }} />
                    <SecondryBtn label='No thanks. i’m ready to shop' sx={{ marginTop: 16, marginBottom: 32 }} />
                </BgCard>
            </View>
        </ScrollView>
    )
}

export default SaveProject

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        padding: 12,
        borderRadius: 44,
        flexDirection: 'row',
        justifyContent: "center",
        alignItems: "center",
    },
})