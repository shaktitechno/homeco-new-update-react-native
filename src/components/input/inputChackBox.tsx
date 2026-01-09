import React, { FC, useEffect, useState } from 'react';
import { View, Text, StyleSheet, ViewStyle, Platform } from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import Colors, { IColor } from '../../constants/colors';
import Font from '../../constants/font';
import Box from 'components/box/box';
import Typography, { TFont } from 'components/typography/typography';


interface IinputField {
    label?: string,
    placeholder?: string,
    value?: boolean,
    isRequired?: boolean,
    sx?: ViewStyle,
    handleChange?:(e:any)=>void,
    borderColor?: keyof IColor
    textFont?: TFont,
    checkboxBorderColor?: string
    checkboxFillColor?: string
    checkMarkColor?: string
}

  
  const InputCheckBox: FC<IinputField> = ({ label = '' , sx, value, handleChange, isRequired=false, borderColor, checkboxBorderColor,checkboxFillColor,checkMarkColor,
    textFont,
  }) => {
    const isIos = Platform.OS == "ios";
    const [isChecked, setIsChecked] = useState(value)
    useEffect(()=>{
        setIsChecked(value)
    }, [value])

    const changeHandle = (val:boolean) => {
        setIsChecked(val)
        handleChange?.(String(val))
    }

   

    return (
        <View style={[styles.container, sx, {gap: isIos ? 2: 4 }]}>
            <CheckBox
                value={isChecked}
                onValueChange={changeHandle}
                style={[styles.checkbox, {transform: [{scale: isIos ? 0.72: 1}]}]}
                boxType='square'
               tintColor={checkboxBorderColor ?? Colors[(borderColor ?? "primary")]}
                  onTintColor={checkboxBorderColor ?? Colors.primary}
                  onCheckColor={checkMarkColor ?? Colors.white}

                  onFillColor={checkboxFillColor ?? Colors.primary}

                onAnimationType="bounce"
                offAnimationType="bounce"
                lineWidth={2}
                // onCheckColor={Colors.}
                 tintColors={{
    true: checkboxFillColor ?? Colors.primary,
    false: checkboxBorderColor ?? Colors[(borderColor ?? "primary")],
  }}
            />  
            {label ? <Typography variant='h5' font={textFont ?? "regular"}  sx={{marginLeft: -4, marginTop: Platform.OS == "ios" ?  -1: 1, flex:1, flexWrap: "wrap", }} >
                {label}
                {isRequired ? <Text style={{ color: "#ED1616" }}>*</Text> : null}
                </Typography> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginTop: 12,
        marginBottom: -12,
      
    },
    checkbox: {
        marginLeft: -4,
        marginTop: -6,
    },
    label: {      
        // flex: 1,
        // flexWrap: 'wrap'
    },
});

export default InputCheckBox;
