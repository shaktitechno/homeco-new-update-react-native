import { StyleSheet, Text, View, ScrollView, useWindowDimensions, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import Typography from 'components/typography/typography'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import LineSepreter from 'components/sepreter/lineSepreter'
import Box from 'components/box/box'
import BgCard from 'components/card/bgCard'
import InputCheckBox from 'components/input/inputChackBox'
import CheckBox from '@react-native-community/checkbox'
import CollapsibleView from 'components/collapseView/collapsView'
import { cabinetListFilter } from 'httpApi/apiRequest'
import SecondryBtn from 'components/button/secondryBtn'
// import { ScrollView } from 'react-native-actions-sheet'


const colors = [
    "View All",
    "Matte Black Shaker",
    "Maple Shaker",
    "Oxford White",
    "Aria-Grey",
    "Delano-Grey",
    "Royal-Blue",
    "Expresso",
    "Light-Grey",
    "Antique-White",
    "Maple Walnut",
    "White Shaker",
    "Gray Shaker",
]

const types = [
    "Faceframe",
    "Frameless"
]



const ProductFilters = ({
    onClosePress = () => { },
    filterData = {}, filter,
    filterClickHandler
}) => {
    // console.log("filter", filter);
    const [dummyfilter, setDummyFilter] = useState(filter)

    // console.log("dummyfilter", dummyfilter)


    const onfilterClick = (id = "", type = "") => {
        setDummyFilter((pre) => {
            if (pre[type].includes((id))) {
                return {
                    ...pre,
                    [type]: pre[type].filter((fi) => (fi != id))
                }
            }
            return {
                ...pre,
                [type]: [...pre[type], id]
            }
        })
    }

    return (
        <Box sx={{ margin: 16, marginVertical: 26, flex: 1 }} >
            <Box isRow justify='space-between'>
                <Box sx={{ flex: 1 }}>
                    <TouchableOpacity onPress={onClosePress}>
                        <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/cross-icon.png")} />
                    </TouchableOpacity>
                </Box>
                <Typography variant='h3' color='black' text='Filters' sx={{ flex: 1, marginLeft: -24 }} />
            </Box>
            <LineSepreter height={1} sx={{ marginTop: 16 }} />
            <ScrollView showsVerticalScrollIndicator={false}>
                <Box isRow sx={{ marginTop: 16, flex: 1 }}>
                    <Typography variant='h3' color='black' text='Colors' />
                    <TouchableOpacity style={{ marginLeft: "auto", }} onPress={() => {
                        setDummyFilter(p => ({
                            color: [], type: [], style: []
                        }))
                    }}>
                        <Typography variant='h6' color='textNeutral' text='Clear all' />
                    </TouchableOpacity>
                </Box>
                {
                    filterData?.colors?.map((clr, ind) => (
                        <Box key={ind} isRow justify='space-between' sx={{ flexDirection: "row-reverse", flex: 1, marginTop: 12, }}>
                            <InputCheckBox
                                value={dummyfilter?.color?.includes(clr.term_id)}
                                handleChange={() => onfilterClick(clr.term_id, "color")}
                            />
                            <Typography variant='h5' sx={{ flex: 1 }}>{clr.name}</Typography>
                        </Box>
                    ))
                }
                <LineSepreter height={1} sx={{ marginTop: 24 }} />
                <CollapsibleView textVarian='h3' height={filterData?.types?.length ? (filterData?.types?.length * 46) : 100} title='Type' sx={{ marginTop: 16 }}>
                    {
                        filterData?.types?.map((typ, ind) => (
                            <Box key={ind} isRow justify='space-between' sx={{ flexDirection: "row-reverse", marginTop: 12 }}>
                                <InputCheckBox
                                    value={dummyfilter?.type?.includes(typ.term_id)}
                                    handleChange={() => onfilterClick(typ.term_id, "type")}
                                />
                                <Typography variant='h5' key={ind}>{typ.name}</Typography>
                            </Box>
                        ))
                    }
                </CollapsibleView>

                <LineSepreter height={1} sx={{ marginTop: 24 }} />

                <CollapsibleView textVarian='h3' height={filterData?.styles?.length ? (filterData?.styles?.length * 46) : 100} title='Style' sx={{ marginTop: 16, }}>
                    {
                        filterData?.styles?.map((stl, ind) => (
                            <Box key={ind} isRow justify='space-between' sx={{ flexDirection: "row-reverse", marginTop: 12, }}>
                                <InputCheckBox sx={{ marginLeft: 12 }}
                                    value={dummyfilter?.style?.includes(stl.term_id)}
                                    handleChange={() => onfilterClick(stl.term_id, "style")}
                                />
                                <Typography variant='h5' key={ind}>{stl.name}</Typography>
                            </Box>
                        ))
                    }
                    <Box sx={{ marginBottom: 56 }} />
                </CollapsibleView>
                <Box sx={{ marginBottom: 24 }} />

                {/* <Box isRow sx={{ marginTop: 16 }}>
                    <Typography variant='h4' color='black' text='Style' />
                    <IconImage sx={{ tintColor: Colors.black, marginLeft: "auto", marginRight: 4 }} width={24} height={24} src={require("assets/icons/chevron-down-icon.png")} />
                </Box> */}
            </ScrollView>
            <SecondryBtn handlePress={() => filterClickHandler(dummyfilter)} sx={{ marginTop: 4 }}>
                <Typography variant='h4' align='center' font='bold' sx={{ padding: 6 }} color='textPrimary'>Show Results</Typography>
            </SecondryBtn>
        </Box>
    )
}

export default ProductFilters

const styles = StyleSheet.create({})