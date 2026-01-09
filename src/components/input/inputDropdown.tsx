import { Platform, StyleSheet, Text, View, ViewStyle } from 'react-native'
import React, { FC } from 'react'
import Typography, { TFont } from 'components/typography/typography'
import SelectDropdown from 'react-native-select-dropdown'
import IconImage from 'components/iconImage/iconImage'
import Box from 'components/box/box'
import Colors, { IColor } from 'constants/colors'

const InputDropdown: FC<{
    options: { label: string, value: string }[],
    label?: string,
    sx?: ViewStyle,
    isRequired?: boolean,
    isSmallDropdown?: boolean,
    placeholder?: string,
    textFont?: TFont,
    placeholderColor?: keyof IColor,
    value?: string,
    error?: string | boolean,
    handleChange?: (e: any) => void,
}> = ({
    options = [{ label: "", value: "" }],
    isRequired,
    isSmallDropdown,
    label,
    placeholder,
    value = "",
    textFont,
    placeholderColor,
    error,
    sx = {},
    handleChange,
}) => {
        // console.log("dropdownvalue", value)
        return (
            <SelectDropdown
                data={options}
                value={options?.find((v) => v == value)}
                // defaultValue={value}
                // {...(value ? { value:options.find((v)=>  v ==value) } : null)}
                onSelect={(selectedItem, index) => {

                    handleChange?.(selectedItem?.value)

                }}
                renderButton={(selectedItem, isOpened) => {

                    return (
                        <Box >
                            {label ? <Typography color='textSecondary' font={textFont ?? "regular"} sx={{ marginTop: 16, ...sx }} >
                                {label}
                                {isRequired ? <Text style={{ color: "#ED1616" }}>*</Text> : null}
                            </Typography> : null}
                            <Box sx={{
                                borderColor: Colors.inputBorderPrimary,
                                borderWidth: 1, 
                                paddingHorizontal: 12,
                                borderRadius: 3,
                                paddingVertical: isSmallDropdown ? 4 : Platform.OS == "ios" ? 12 : 16,
                                marginTop: 16,
                                paddingRight: isSmallDropdown ? 40 : 12
                            }}>
                                {
                                    (selectedItem && selectedItem.label)
                                        ? <Typography variant='h4' color='black' sx={{ fontSize: 14.5 }}>
                                            {selectedItem.label}
                                        </Typography>
                                        : value
                                            ? <Typography variant='h4' color='black' sx={{ fontSize: 14.5 }} >
                                                {value}
                                            </Typography> :
                                            <Typography variant='h5' color={placeholderColor ?? "textNeutral"} >
                                                {placeholder}
                                            </Typography>
                                }

                                <Box sx={{
                                    position: "absolute",
                                    right: isSmallDropdown ? 0 : 12,
                                    top: "50%",
                                    bottom: "50%",
                                    marginVertical: "auto",
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}>
                                    {isOpened ? <IconImage width={24} height={24} src={require("assets/icons/chevron-up-icon.png")} />
                                        : <IconImage width={24} height={24} src={require("assets/icons/chevron-down-icon.png")} />}
                                </Box>
                            </Box>
                            {
                                error ? <Typography font='regular' variant='h6' color='textError' sx={{ marginTop: 8 }}>{error}</Typography> : null
                            }
                        </Box>

                    )
                }
                }
                renderItem={(item, index, isSelected) => {
                    return (
                        <Box sx={{ ...(isSelected && { backgroundColor: '#D2D9DF', }), }}>
                            <Typography variant='h4' sx={{ marginVertical: 8 }}>{item.label}</Typography>
                        </Box>

                    );
                }}
                showsVerticalScrollIndicator={false}
                dropdownStyle={{
                    padding: 8,
                    borderRadius: 6
                }}
            />
        )
    }

export default InputDropdown