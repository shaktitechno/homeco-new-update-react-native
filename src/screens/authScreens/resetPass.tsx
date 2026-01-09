import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AuthLayout from 'components/layout/authLayout'
import InputField from 'components/input/inputField'
import InputCheckBox from 'components/input/inputChackBox'
import PrimaryBtn from 'components/button/primaryBtn'
import Typography from 'components/typography/typography'
import Colors from 'constants/colors'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import { useNavigation, useRoute } from '@react-navigation/native'

const ResetPass = () => {
    const navigation = useNavigation();
    const route = useRoute();

    return (
        <AuthLayout>

            {/* <Box isRow justify='space-between' sx={{ padding: 16 }}>
                <Box>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                    </TouchableOpacity>
                </Box>
                <Typography variant='h3' align='center' color='black' font='bold' text='Password Reset' sx={{ flex: 1, marginRight: 24 }} />
            </Box> */}

            <View>
                <View style={{
                    padding: 16, elevation: 6, margin: 16,
                    borderRadius: 4,
                    backgroundColor: Colors.white,
                    shadowColor: Colors.primary,
                    shadowOffset: { width: 2, height: 5 },
                    shadowOpacity: 0.2,
                    shadowRadius: 6,
                }}>
                    <Box isRow justify='space-between'>
                        <TouchableOpacity onPress={() => navigation.navigate("signin" as never)}>
                            <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                        </TouchableOpacity>
                        <Typography
                            color="black"
                            variant='h2'
                            font='bold'
                            align='center'
                            text='Password Reset'
                            sx={{
                                marginTop: 8,
                             flex: 1, marginRight: 24
                            }}
                        />
                    </Box>

                    <Box isRow justify='center' sx={{
                        backgroundColor: Colors.bgSuccess, padding: 8,
                        borderRadius: 3,
                        marginTop: 38
                    }}>
                        <IconImage width={20} height={20} color='textSuccess' src={require("assets/icons/check-icon.png")} />
                        <Typography variant='h4' color='textSuccess'>  Password reset email has been sent.</Typography>
                    </Box>
                    <Typography
                        color="textSecondary"
                        variant='h6'
                        font="regular"
                        align='center'

                        sx={{
                            marginTop: 24
                        }}
                    >
                        An email has been sent to <Typography
                            variant='h6' font='bold'>{route.params?.email ?? ""}</Typography> with instruction for resetting your password.
                    </Typography>

                    <Typography
                        color="textSecondary"
                        variant='h6'
                        font="regular"
                        align='center'

                        sx={{
                            marginTop: 16,
                            marginBottom: 28,
                            paddingHorizontal: 24
                        }}
                    >
                        This email may take a few minutes to arrive in your inbox.
                    </Typography>
                </View>
            </View>

        </AuthLayout >
    )
}

export default ResetPass

const styles = StyleSheet.create({})