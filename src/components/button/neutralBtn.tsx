import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import { FC, ReactNode } from 'react'
import Colors from '../../constants/colors'
import Font from '../../constants/font'

interface IButtonField {
    label?: string,
    placeholder?: string,
    value?: string,
    isRequired?: boolean
    handlePress?: () => {}
    sx?: ViewStyle,
    children?: ReactNode

}

const NeutralBtn: FC<IButtonField> = ({ handlePress, label, children, sx = {} }) => {
    return (
        <View style={[styles.container, sx]}>
            <TouchableOpacity style={[styles.btn, sx]} onPress={handlePress} >
                {label ? <Text style={styles.buttonText}>{label}</Text> : null}
                {children ?? null}
            </TouchableOpacity>
        </View>
    )
}

export default NeutralBtn

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        justifyContent: 'center',
        // marginHorizontal: 16,
        // backgroundColor: Colors.primary
    },
    btn: {
        backgroundColor: Colors.white,
        padding: 6,
        gap: 10,
        borderRadius: 3,
        borderWidth: 1,
        borderColor: Colors.black,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        // shadowOpacity: 0.8,
        shadowRadius: 2,

    },
    buttonText: {
        color: Colors.primary,
        fontSize: 16,
        textAlign: 'center',
        fontFamily: Font.bold
    }
})