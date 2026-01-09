import { Text, View, ViewStyle } from 'react-native'
import { FC, ReactNode } from 'react'


type TFlexAlignType =
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'stretch'
    | 'baseline'
    | undefined;

type TJustifyContent =
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly'
    | undefined;

const Box: FC<{
    isRow?: boolean,
    items?: TFlexAlignType,
    justify?: TJustifyContent,
    sx?: ViewStyle
    children?: ReactNode,
}> = ({
    isRow = false,
    items = "center",
    justify = "flex-start",
    children,
    sx
}) => {
        return (
            <View style={[
                isRow ? {
                    flexDirection: 'row',
                    justifyContent: justify,
                    alignItems: items
                } : {},
                 sx,
                ]}>
                {children}
            </View>
        )
    }

export default Box
