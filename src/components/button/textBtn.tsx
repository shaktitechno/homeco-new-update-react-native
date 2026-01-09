import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import  { FC, ReactNode } from 'react'
import Colors from '../../constants/colors'
import Font from '../../constants/font'
import Typography from 'components/typography/typography'

interface IButtonField {
    label?: string,
    placeholder?: string,
    value?: string,
    isRequired?: boolean
    isSubmitting?: boolean
    handlePress?: () => void
    sx?: ViewStyle,
    btnSx?: ViewStyle,
    children?: ReactNode

}

const TextBtn: FC<IButtonField> = ({ handlePress, label, selectedBtn, isSelected, isSubmitting, sx = {} }) => {

    if(selectedBtn ? isSubmitting && selectedBtn == isSelected : isSubmitting){

        return (
            <ActivityIndicator  color={Colors.primary} style={[{}, sx]} />
        )
    } else

    return (
            <TouchableOpacity style={[sx]} onPress={handlePress} >
                {label ? <Typography variant='h6' color='primary'> 
                {
                  label
                }
                    </Typography> : null} 
            </TouchableOpacity>
    )
}

export default TextBtn

const styles = StyleSheet.create({
})