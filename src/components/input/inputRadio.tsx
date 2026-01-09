import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import React, { FC, useState } from 'react'
import Typography, { TFont } from 'components/typography/typography';
import Colors from 'constants/colors';
import IconImage from 'components/iconImage/iconImage';


const RadioDot = ({ selected = false, isCheckIcon = false }) => (

    isCheckIcon && selected
        ? <IconImage color='primary' width={20} height={20} src={require("assets/icons/check-icon.png")} />
        : <View style={[styles.radioCircle, selected && styles.selectedRadio]} />
);

const RadioButton = ({ selected = false, onSelect = () => { }, isCheckIcon = false }) => (
    <TouchableOpacity
        style={styles.radioContainer}
        onPress={onSelect}
    >
        <RadioDot selected={selected} isCheckIcon={isCheckIcon} />
    </TouchableOpacity>
);

const InputRadio: FC<{
    value: null
    options: { label: string, value: string }[],
    label?: string, sx?: ViewStyle,
    textFont?: TFont,
    handleChange?: (e: any) => void,
    isCheckIcon?: boolean

}> = ({ options = [{ label: "", value: "" }], label = '', value=null, sx = {}, textFont, handleChange, isCheckIcon }) => {
    const [selectedValue, setSelectedValue] = useState<string | null>(value);

    const handleSelect = (value: string) => {
        setSelectedValue(value);
        handleChange?.(value)
    };
    return (
        <View style={[styles.container, sx]}>
            {
                label ? <Typography
                    variant='h3'
                    color='textSecondary'
                    font={"regular"}
                    sx={{ marginBottom: 4 }}
                >
                    {label}
                </Typography> : null
            }
            {
                <View style={styles.radioGroup}>
                    {options?.map(op => (
                        <TouchableOpacity onPress={() => handleSelect(op.value)} key={op.value} style={styles.radioItem}>
                            <RadioButton
                                selected={selectedValue === op.value}
                                onSelect={() => handleSelect(op.value)}
                                isCheckIcon={isCheckIcon}
                            />
                            <Typography font={textFont ?? "regular"} variant='h4' sx={{ marginRight: "auto", flexWrap: "wrap" }}>
                                {op.label}
                            </Typography>
                        </TouchableOpacity>
                    ))
                    }
                </View>
            }
        </View>
    )
}

export default InputRadio

const styles = StyleSheet.create({
    container: {
        marginTop: 12
    },
    label: {
        fontSize: 18,
        marginBottom: 10,
    },
    radioGroup: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: "space-between"
    },
    radioItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 8,
        flex: 1,
        gap: 8
    },
    radioContainer: {
        width: 16,
        height: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        // marginRight: 10,
    },
    radioCircle: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: 'transparent',
    },
    selectedRadio: {
        backgroundColor: Colors.primary,
    },
    radioText: {
        fontSize: 16,
    },
});