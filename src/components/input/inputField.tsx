import { StyleSheet, Text, TextInput, View, ViewStyle, Platform, TextStyle, KeyboardTypeOptions ,useWindowDimensions} from 'react-native'
import { FC, ReactNode } from 'react'
import Colors, { IColor } from '../../constants/colors'
import Font from '../../constants/font'
import Typography, { TFont, TVariant } from 'components/typography/typography'
import Box from 'components/box/box'

interface IinputField {
  inputRef?: any,
  label?: string,
  placeholder?: string,
  value?: string,
  isRequired?: boolean,
  isMultiline?: boolean,
  maxLength?: number,
  rows?: number
  sx?: ViewStyle,
  textSx?: TextStyle,
  inputSx?: ViewStyle,
  rightChild?: ReactNode
  secureTextEntry?: boolean
  helpText?: string,
  error?: string | boolean,
  textVariant?: TVariant,
  textFont?: TFont,
  placeholderColor?:keyof IColor,
  handleChange?: (e: any) => void,
  handleBlur?: (e: any) => void,
  keyboardType?: KeyboardTypeOptions,
  onKeyPress?:(e: any) => string|void|undefined
}

const InputField: FC<IinputField> = ({
  inputRef,
  label = "",
  placeholder = '',
  value = "",
  isRequired = false,
  isMultiline = false,
  maxLength,
  rows = 1,
  sx = {},
  secureTextEntry,
  rightChild,
  helpText,
  textSx,
  inputSx,
  textVariant,
  textFont,
  placeholderColor,
  handleChange,
  handleBlur,
  error,
  keyboardType,
  onKeyPress

}) => {

  const { width ,fontScale} = useWindowDimensions();

  // Dynamic font size based on screen width
  const fontSizeInput = width > 360 ? 16 : 14;
  
  return (
    <View style={[sx]}>
      {label ? <Typography
        variant={textVariant ?? "h3"}
        color='textSecondary'
        sx={{ marginTop: 12, ...textSx }}
        font={textFont ?? "regular"}>
        {label}
        {isRequired ? <Text style={{ color: "#ED1616", }}>*</Text> : null}
      </Typography> : null}
      <Box isRow justify='space-between' items='center' sx={{ marginTop: 12 }}>
        <TextInput
          style={[{ textAlignVertical: isMultiline ? 'top' : 'center', padding: 10, minHeight: isMultiline ? (rows * 30) : 0 ,fontSize:fontSizeInput / fontScale}, styles.input, inputSx]}
          placeholder={placeholder}
          placeholderTextColor={Colors[placeholderColor ?? "textNeutral"]}
          // value = {value}
          {...(value ? { value } : null)}
          onChangeText={handleChange}
          secureTextEntry={secureTextEntry}
          multiline={isMultiline}
          maxLength={maxLength}
          numberOfLines={rows}
          keyboardType={keyboardType}
          onBlur={handleBlur}
          onKeyPress={onKeyPress}
          ref={inputRef}
        />
        {
          rightChild ?
            <Box sx={{ position: "absolute", marginRight: "auto", right: 16 }}>
              {rightChild}
            </Box> : null
        }
        
      </Box>
      {
          helpText ?
            <Typography color='textNeutral' variant='h6' sx={{marginTop: 8}} >
              {helpText}
            </Typography> : null
        }
      {
        error ? <Typography font='regular' variant='h6' color='textError' sx={{ marginTop: 8 }}>{error}</Typography> : null
      }

    </View>
  )
}

export default InputField

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  input: {
    borderColor: Colors.inputBorderPrimary,
    borderWidth: 1,
    fontFamily: Font.medium,
    width: '100%',
    paddingHorizontal: 12,
    color: Colors.black,
    backgroundColor: Colors.textTertiary,
    // marginBottom: 20,
    fontWeight: 'normal',
    borderRadius: 3,
    flex: 1
  },

});
