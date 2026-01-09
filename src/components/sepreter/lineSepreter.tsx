import { StyleSheet, Text, View, ViewStyle } from 'react-native'
import  { FC } from 'react'
import Colors from 'constants/colors'

const LineSepreter: FC<{ height?: number, sx?: ViewStyle }> = ({height, sx}) => {
    return (
        <View style={[{
            height: height ?? 1,
            backgroundColor: Colors.inputBorderPrimary,
            marginVertical: 5
        }, sx]} />
    )
}

export default LineSepreter

const styles = StyleSheet.create({})