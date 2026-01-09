import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Typography from 'components/typography/typography'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import LineSepreter from 'components/sepreter/lineSepreter'
import Box from 'components/box/box'
import BgCard from 'components/card/bgCard'
import InputCheckBox from 'components/input/inputChackBox'
import CheckBox from '@react-native-community/checkbox'
import { useNavigation } from '@react-navigation/native'

const ProductFilter = () => {
    const navigation = useNavigation()


    const colors = [
        "viewAll",
        "viewAll",
        "viewAll",
        "viewAll",
        "viewAll",
        "viewAll",
        "viewAll",
        "viewAll",
        "viewAll",
        "viewAll",
        "viewAll",
        "viewAll",
        "viewAll",
    ]

    const types = [
        "faseframe",
        "frameless"
    ]
    const styles = [
        "raised panel",
        "shaker"
    ]
    return (
        <ScrollView>
            <BgCard sx={{
                marginTop: 24
            }}>
                <View style={{ margin: 16, marginTop: 26 }}>

                    <Box isRow justify='space-between'>
                        <Box sx={{ flex: 1 }}>
                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/cross-icon.png")} />
                            </TouchableOpacity>
                        </Box>
                        <Typography variant='h3' color='black' text='Filters' sx={{ flex: 1, marginLeft: -24 }} />
                    </Box>
                    <LineSepreter height={1} sx={{ marginTop: 16 }} />
                    <Box isRow sx={{ marginTop: 16 }}>
                        <Typography variant='h4' color='black' text='Colors' />
                        <Typography variant='h6' color='inputBorderPrimary' text='clear all' sx={{ marginLeft: "auto" }} />
                    </Box>
                    {
                        colors?.map((clr, ind) => (
                            <Box key={ind} isRow justify='space-between' sx={{ flexDirection: "row-reverse" }}>
                                <CheckBox
                                // value={isChecked}
                                // onValueChange={setIsChecked}
                                // style={styles.checkbox}
                                // tintColors={{ true: Colors.primary, false: Colors.primary }}
                                />
                                <Typography variant='h5' key={ind}>{clr}</Typography>
                            </Box>
                        ))
                    }
                    <LineSepreter height={1} sx={{ marginTop: 16 }} />

                    <Box isRow sx={{ marginTop: 16 }}>
                        <Typography variant='h4' color='black' text='Type' />
                        <IconImage sx={{ tintColor: Colors.black, marginLeft: "auto" }} width={34} height={34} src={require("assets/icons/chevron-down-icon.png")} />
                    </Box>
                    {
                        types?.map((typ, ind) => (
                            <Box key={ind} isRow justify='space-between' sx={{ flexDirection: "row-reverse" }}>
                                <CheckBox
                                // value={isChecked}
                                // onValueChange={setIsChecked}
                                // style={styles.checkbox}
                                // tintColors={{ true: Colors.primary, false: Colors.primary }}
                                />
                                <Typography variant='h5' key={ind}>{typ}</Typography>
                            </Box>
                        ))
                    }

                    <LineSepreter height={1} sx={{ marginTop: 16 }} />

                    <Box isRow sx={{ marginTop: 16 }}>
                        <Typography variant='h4' color='black' text='style' />
                        <IconImage sx={{ tintColor: Colors.black, marginLeft: "auto" }} width={34} height={34} src={require("assets/icons/chevron-down-icon.png")} />
                    </Box>
                    {
                        styles?.map((stl, ind) => (
                            <Box key={ind} isRow justify='space-between' sx={{ flexDirection: "row-reverse" }}>
                                <CheckBox
                                // value={isChecked}
                                // onValueChange={setIsChecked}
                                // style={styles.checkbox}
                                // tintColors={{ true: Colors.primary, false: Colors.primary }}
                                />
                                <Typography variant='h5' key={ind}>{stl}</Typography>
                            </Box>
                        ))
                    }
                </View>
            </BgCard>
        </ScrollView>
    )
}

export default ProductFilter

const styles = StyleSheet.create({})