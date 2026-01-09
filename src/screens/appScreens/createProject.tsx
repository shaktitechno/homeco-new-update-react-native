import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Typography from 'components/typography/typography'
import Colors from 'constants/colors'
import IconImage from 'components/iconImage/iconImage'
import BgCard from 'components/card/bgCard'
import InputField from 'components/input/inputField'
import PrimaryBtn from 'components/button/primaryBtn'
import SecondryBtn from 'components/button/secondryBtn'
import CollapsibleView from 'components/collapseView/collapsView'




const data = [
    { id: '1', title: 'Review order' },
    { id: '2', title: 'Print retail quote' },
    { id: '3', title: 'Print wholesale quote' },
    { id: '4', title: 'Edit' },
    // Add more items here
];
const ItemSeparator = () => <View style={styles.separator} />;


const CreatProject = () => {
    return (
        <ScrollView>
            <View style={{ marginHorizontal: 16, marginTop: 26 }}>
                <Typography variant='h2' color='black' text='Standard project' />
                <BgCard sx={{
                    marginTop: 24,
                }}>
                    <Typography variant='h3' color='black' align='center' sx={{ marginHorizontal: 32, marginTop: 16 }} >
                        Standard one cabinet line at a time shopping experience
                    </Typography>
                    <InputField label='' placeholder='Project Name' sx={{ marginTop: 32 }} />
                    <PrimaryBtn
                        label='Save to my projects'
                        sx={{ marginTop: 38, marginBottom: 32 }} />
                </BgCard>
                <Typography variant='h2' font='bold' color='black' text='Standard project' sx={{ marginTop: 32 }} />
                <BgCard sx={{
                    marginTop: 24,
                }}>
                    <Typography variant='h5' color='black'   >
                        select state to check sales tax
                    </Typography>
                    <InputField label='' placeholder='Select State' sx={{ marginTop: 16 }} />

                </BgCard>

            </View>
            <BgCard sx={{
                marginTop: 16,
                marginHorizontal: 16,
                // paddingBottom: 48
            }}>
                <CollapsibleView title='Asd' height={340}>
                    {
                        data?.map(item => (
                            <View key={item.id}>
                                <ItemSeparator />
                                <View style={{ flexDirection: 'row', padding: 6, alignItems: "center" }}>
                                    <IconImage sx={{ tintColor: Colors.black, marginRight: 16 }} width={20} height={20} src={require("assets/icons/shop.png")} />
                                    <Typography variant='h6'>{item.title}</Typography>
                                </View>
                            </View >
                        ))
                    }
                    <View style={{ flexDirection: 'row', padding: 4, justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
                        <PrimaryBtn label='Finalize order' sx={{ width: "auto", paddingHorizontal: "auto" }} />
                        <SecondryBtn label='Upload files' />
                    </View>
                    <View style={{ flexDirection: 'row', padding: 4, alignItems: "center", marginTop: 16 }}>
                        <IconImage sx={{ tintColor: Colors.primary, marginRight: 16 }} width={20} height={20} src={require("assets/icons/shop.png")} />
                        <Typography variant='h6'>6638a161cd168_approach.png</Typography>
                    </View>
                    <View style={{ flexDirection: 'row', padding: 4, alignItems: "center" }}>
                        <IconImage sx={{ tintColor: Colors.primary, marginRight: 16 }} width={20} height={20} src={require("assets/icons/shop.png")} />
                        <Typography variant='h6'>6638a161cd168_approach.png</Typography>
                    </View>

                </CollapsibleView>
            </BgCard>
            <BgCard sx={{
                marginTop: 16,
                marginHorizontal: 16
            }}>
                <CollapsibleView title='Sss' >
                    {
                        data?.map(item => (
                            <View key={item.id}>
                                <ItemSeparator />
                                <View style={{ flexDirection: 'row', padding: 6, alignItems: "center" }}>
                                    <IconImage sx={{ tintColor: Colors.black, marginRight: 16 }} width={20} height={20} src={require("assets/icons/shop.png")} />
                                    <Typography variant='h6'>{item.title}</Typography>
                                </View>
                            </View >
                        ))
                    }
                </CollapsibleView>
            </BgCard>
            <BgCard sx={{
                marginTop: 16,
                marginHorizontal: 16,
                marginBottom: 32
            }}>
                <CollapsibleView title='Sss' >
                    {
                        data?.map(item => (
                            <View key={item.id}>
                                <ItemSeparator />
                                <View style={{ flexDirection: 'row', padding: 4, alignItems: "center" }}>
                                    <IconImage sx={{ tintColor: Colors.black, marginRight: 16 }} width={20} height={20} src={require("assets/icons/shop.png")} />
                                    <Typography variant='h6'>{item.title}</Typography>
                                </View>
                            </View >
                        ))
                    }
                </CollapsibleView>
            </BgCard>
        </ScrollView >

    )
}

export default CreatProject

const styles = StyleSheet.create({
    item: {
        backgroundColor: '#f9c2ff',
        padding: 20,
        marginHorizontal: 10,
        borderRadius: 5,
    },

    separator: {
        height: 1,
        backgroundColor: '#cccccc',
        marginVertical: 5,
    },
});