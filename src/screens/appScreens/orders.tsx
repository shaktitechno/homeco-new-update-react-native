import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BgCard from 'components/card/bgCard'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import Typography from 'components/typography/typography'
import LineSepreter from 'components/sepreter/lineSepreter'

const Orders = () => {
    return (
        <ScrollView>
            <BgCard sx={{
                marginTop: 24,
                padding: 0
            }}>
                <View style={{ marginTop: 26 }}>

                    <Box isRow justify='space-between' sx={{ paddingHorizontal: 16 }}>
                        <Box>
                            <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                        </Box>
                        <Typography variant='h3' align='center' color='black' text='Shipping Method' sx={{ flex: 1, marginRight: 24 }} />

                    </Box>
                    <LineSepreter height={1} sx={{ marginTop: 16 }} />

                    <Box isRow justify='center' sx={{ backgroundColor: Colors.primary, padding: 4, gap: 4, marginTop: 16 }}>
                        <IconImage sx={{ tintColor: Colors.white, }} width={15} height={15} src={require("assets/icons/check-icon.png")} />
                        <Typography variant='span' color='white'>
                            Have a coupon? Click here to enter your code
                        </Typography>
                    </Box>
                </View>
            </BgCard>
        </ScrollView>
    )
}

export default Orders

const styles = StyleSheet.create({})