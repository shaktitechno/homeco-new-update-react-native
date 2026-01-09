import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View ,ScrollView} from 'react-native'
import React, { useState } from 'react'
import Box from 'components/box/box'
import Typography from 'components/typography/typography'
import IconImage from 'components/iconImage/iconImage'
import InputDropdown from 'components/input/inputDropdown'
import InputCheckBox from 'components/input/inputChackBox'
import SecondryBtn from 'components/button/secondryBtn'
import Colors from 'constants/colors'

const DimensionFilter = ({ onClose, productListData, filterClickHandler, filter, isFetching }) => {
    const [isSelect, setIsSelect] = useState(false)
    // console.log("filter", filter);
    const [dummyfilter, setDummyFilter] = useState(filter)

    
    // console.log("isSelect", isSelect)
    // console.log("productListDataddd", productListData)

    const newData = {
        "count":0,
        "description":"",
        "filter":"raw",
        "name":"VIEW ALL",
        "parent":0,
        "slug":"view_all",
        "taxonomy":"product_cat",
        "term_group":0,
        "term_id":'view_all',
        "term_order":"0",
        "term_taxonomy_id":0
    }
    
    productListData?.parent_categories.splice(0, 0, newData);

    const parent_categories = productListData?.parent_categories.filter(
        (item:any, index:any, self:any) => self.findIndex(obj => obj.term_id === item.term_id) === index
    );
    
    const isCategoryExist = parent_categories?.find((cat) =>
        dummyfilter?.category?.includes(cat.term_id)
    )

    // console.log("productListData?.parent_categories", productListData?.parent_categories)

    const onfilterClick = (id, type,select?:any) => {

        try {
            
            setDummyFilter((pre) => {

                if (pre[type]?.includes((id))) {
                    return {
                        ...pre,
                        [type]: pre[type]?.filter((fi) => (fi != id))
                    }
                }
                //*** comment for search render on click the "Show Results button" ***//
                if(select === "select"){
                    filterClickHandler(
                        {
                            ...pre,
                            [type]: type == "category" ? [id] : [...pre[type], id]
                        }
                    )
                }
                return {
                    ...pre,
                    [type]: type == "category" ? [id] : [...pre[type], id]
                }
            })

            // setTimeout(() => {
            //     filterClickHandler(dummyfilter)
            // }, 200)
        } catch (err) {
            console.log("error", err)
        }

    }

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1,paddingBottom: 80 }}>
        <Box sx={{ padding: 16 }}>

            <Box isRow sx={{ marginTop: 4, }}>
                <Typography variant='h4' color='black'>Select Cabinet</Typography>
                <TouchableOpacity style={{ marginLeft: "auto" }} onPress={onClose}>

                    <IconImage width={24} height={24} src={require("assets/icons/cross-icon.png")} />
                </TouchableOpacity>
            </Box>

            <InputDropdown
                isRequired
                placeholder='All'
                handleChange={(e) => onfilterClick(e, "category","select")}
                value={isCategoryExist?.name}

                options={
                    parent_categories?.map((cat) => ({
                        label: cat.name,
                        value: cat.term_id
                    }))
                    
                }
            />

            {/* </Box> */}

            {isCategoryExist?.name != 'VIEW ALL' &&
                
                <>
                    {/* <Typography variant='h4' color='black' sx={{ marginTop: 1 }}>
                        {/* By Type */}
                    {/* </Typography> */}
                    {/* {isCategoryExist ?
                        <InputCheckBox
                            borderColor={"neutral"}
                            label={`VIEW ALL ${isCategoryExist.name}`}
                            value={true}
                            sx={{ marginTop: 16 }}
                        />
                        : null
                    }
                    {isCategoryExist ?
                        <InputCheckBox borderColor={"neutral"} label={`${isCategoryExist.name}`} sx={{ marginTop: 16 }} />
                        : null
                    } */}
                </>
                
            }
            
            {/* <InputCheckBox borderColor={"neutral"} label='View all base cornet cabinets' sx={{ marginTop: 16 }} /> */}
            {/* <InputCheckBox borderColor={"neutral"} label='Base corner cabinets' sx={{ marginTop: 16 }} /> */}

            {
                isFetching
                    ? <ActivityIndicator size="large" color={Colors.primary} style={{ marginVertical: 100 }} />
                    : <Box>
                        <Typography variant='h4' sx={{ marginTop: 24 }}>
                            Width ({productListData?.product_dimension?.unit})
                        </Typography>

                        <Box isRow sx={{ gap: 16, marginTop: 12, flexWrap: "wrap" }}>
                            {
                                (
                                    Array.isArray(productListData?.product_dimension?.dimension?.width)
                                        ? productListData?.product_dimension?.dimension?.width
                                        : Object?.values(productListData?.product_dimension?.dimension?.width)
                                )?.map((width, ind) => (
                                    <TouchableOpacity key={ind + width}
                                        onPress={() => {
                                            onfilterClick(width?.width, "width")
                                            // setIsSelect(width?.width)
                                        }}>
                                        <Box sx={{ borderWidth: 1, padding: 4, borderRadius: 2, borderColor: dummyfilter?.width?.includes(width?.width) ? Colors.primary : Colors.inputBorderPrimary ,}}>
                                            <Typography variant='span'>{width?.width}</Typography>
                                        </Box>
                                    </TouchableOpacity>
                                ))
                            }
                        </Box>

                        <Typography variant='h4' sx={{ marginTop: 16 }}>
                            Height ({productListData?.product_dimension?.unit})
                        </Typography>

                        <Box isRow sx={{ gap: 17, marginTop: 12, flexWrap: "wrap" }}>
                            {Object.values(productListData?.product_dimension?.dimension?.height)?.map((height, ind) => (
                                <TouchableOpacity key={ind} onPress={() => {
                                    onfilterClick(height?.height, "height")
                                    // setIsSelect(height?.height)
                                }} >
                                    <Box sx={{ borderWidth: 1, padding: 4, borderRadius: 2, borderColor: dummyfilter?.height?.includes(height?.height) ? Colors.primary : Colors.inputBorderPrimary }}>
                                        <Typography variant='span'>{height?.height}</Typography>
                                    </Box>
                                </TouchableOpacity>
                            ))}
                        </Box>

                        <Typography variant='h4' sx={{ marginTop: 16 }}>
                            Depth ({productListData?.product_dimension?.unit})
                        </Typography>

                        <Box isRow sx={{ gap: 16, marginTop: 12, flexWrap: "wrap" }}>
                            {
                                (
                                    Array.isArray(productListData?.product_dimension?.dimension?.length)
                                        ? productListData?.product_dimension?.dimension?.length
                                        : Object.values(productListData?.product_dimension?.dimension?.length)
                                )?.map((length, ind) => (
                                    <TouchableOpacity key={ind} onPress={() => {
                                        onfilterClick(length?.length, "length")
                                        // setIsSelect(length?.length)
                                    }}>
                                        <Box sx={{ borderWidth: 1, padding: 4, borderRadius: 2, borderColor: dummyfilter?.length?.includes(length?.length) ? Colors.primary : Colors.inputBorderPrimary }}>
                                            <Typography variant='span'>{length?.length}</Typography>
                                        </Box>
                                    </TouchableOpacity>
                                ))
                            }
                        </Box>
                    </Box>
            }



        </Box>
        <View style={{
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 19 ,
    backgroundColor: 'white'
  }}>
            <SecondryBtn handlePress={() => {
                filterClickHandler(dummyfilter)
                onClose()
            }} sx={{ marginTop:10 }}>
                <Typography variant='h4' align='center' font='bold' sx={{ padding: 6 }} color='textPrimary'>Show Results</Typography>
            </SecondryBtn>
            </View>
        </ScrollView>
    )
}

export default DimensionFilter

const styles = StyleSheet.create({})