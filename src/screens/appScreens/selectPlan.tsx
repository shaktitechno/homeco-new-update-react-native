import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Typography from 'components/typography/typography'
import BgCard from 'components/card/bgCard'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import PrimaryBtn from 'components/button/primaryBtn'

const SelectPlan = () => {
    return (
        <ScrollView>
            <View style={{ marginHorizontal: 16, marginTop: 26 }}>
                <Typography variant='h2' color='black' text='Standard project' />
                <BgCard sx={{
                    marginTop: 24,
                }}>

                    <View style={{ justifyContent: "space-between", flexDirection: "row" }}>
                        <Typography variant='h3' font='bold' color='textPrimary'>
                            Standard design
                        </Typography>
                        <Typography variant='h1' font='bold' color='textPrimary'>
                            $ 30
                        </Typography>
                    </View>
                    <View style={{ marginTop: 24 }}>
                        <Typography variant='h6' color='black'>
                            {`\u2022`} 2-4 day turnaround
                        </Typography>
                        <Typography variant='h6' color='black' sx={{ marginTop: 12 }}>
                            {`\u2022`}  one free revision (1-2 day turnaround) & $10 additional revisions
                        </Typography>

                        <Typography variant='h6' color='black' sx={{ marginTop: 12 }}>
                            {`\u2022`}  standard design package/prints
                        </Typography>
                    </View>
                </BgCard>


                <BgCard sx={{
                    marginTop: 24,
                }}>

                    <View style={{ justifyContent: "space-between", flexDirection: "row" }}>
                        <Typography variant='h3' font='bold' color='textPrimary'>
                            Premium design
                        </Typography>
                        <Typography variant='h1' font='bold' color='textPrimary'>
                            $ 30
                        </Typography>
                    </View>
                    <View style={{ marginTop: 24 }}>
                        <Typography variant='h6' color='black'>
                            {`\u2022`} 2-4 day turnaround
                        </Typography>
                        <Typography variant='h6' color='black' sx={{ marginTop: 12 }}>
                            {`\u2022`}  one free revision (1-2 day turnaround) & $10 additional revisions
                        </Typography>

                        <Typography variant='h6' color='black' sx={{ marginTop: 12 }}>
                            {`\u2022`}  standard design package/prints
                        </Typography>
                    </View>
                </BgCard>
                <PrimaryBtn label='Order a design' sx={{ marginTop: 36 }} />
            </View>

        </ScrollView>

    )
}

export default SelectPlan

const styles = StyleSheet.create({})