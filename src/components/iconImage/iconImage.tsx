import { ActivityIndicator, Image, ImageStyle, StyleSheet, Text, TextStyle, View } from 'react-native'
import React, { FC } from 'react'
import Colors, { IColor } from 'constants/colors'


type TColore = keyof IColor

interface IiconImage {
    src: any,
    color?: TColore,
    isSubmitting?: boolean
    sx?: ImageStyle,
    width?: number,
    height?: number,
    disableTint?: boolean
}

const IconImage: FC<IiconImage> = ({
    src = "",
    color = "secondary",
    isSubmitting,
    height = 36,
    width = 36,
    sx = {},
    disableTint = false,
}) => {
 
    if(isSubmitting ){
        return (
            <ActivityIndicator  color={Colors.primary} style={[{}, sx]} />
        )
    }

    return (

        <Image source={src}  style={[
        { width, height },
        !disableTint && { tintColor: Colors[color] },
        sx,
      ]} />

    )
}

export default IconImage

const styles = StyleSheet.create({})