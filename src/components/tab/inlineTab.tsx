import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import { FC, ReactNode, useState } from 'react'
import Colors from 'constants/colors'
import Box from 'components/box/box'
import Typography from 'components/typography/typography'

const InlineTab: FC<{ height?: number, tabTitle: [string], tab:string, setTab:string, children?: ReactNode, sx?: ViewStyle }> = ({ tabTitle, children, tab, setTab, sx }) => {
// const [tab, setTab] = useState(tabTitle[0])

    return (
        <Box>
            <Box isRow justify='space-between' items='flex-start' sx={{ marginTop: 24, zIndex: 2 }}>
                {
                    tabTitle?.map((data) => (
                        <TouchableOpacity  onPress={(e) => setTab(data)} style={{position: "relative"}} key={data}>
                        <Typography variant='h5' sx={{paddingBottom: 8}} color='black' font='bold'>{data}</Typography>
                        {
                            data == tab ?  <View style={[{
                                height: 2,
                                position: "absolute",
                                width: "100%",
                                bottom:-2,
                                zIndex:2,
                                backgroundColor: Colors.primary,
                            },]} />
                            : null
                        }
                    </TouchableOpacity>
                    ))
                }
            </Box>
            <Box sx={{ position: "relative" }}>
                <View style={[{
                    height: 2,
                    backgroundColor: Colors.inputBorderPrimary,
                    zIndex: 1
                },]} />
            </Box>
            {children ?? null}
        </Box>
    )
}

export default InlineTab

const styles = StyleSheet.create({})