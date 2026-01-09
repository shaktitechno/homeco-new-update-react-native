import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Typography from 'components/typography/typography'
import BgCard from 'components/card/bgCard'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
import LineSepreter from 'components/sepreter/lineSepreter'
import InputField from 'components/input/inputField'
import InputRadio from 'components/input/inputRadio'
import Box from 'components/box/box'
import PrimaryBtn from 'components/button/primaryBtn'
import InputCheckBox from 'components/input/inputChackBox'
import InputDropdown from 'components/input/inputDropdown'
import { useNavigation } from '@react-navigation/native'

const UploadBtn = () => {
    return (
        <Box isRow justify='space-between' sx={{ borderRadius: 10, borderColor: Colors.primary, borderStyle: "dashed", borderWidth: 1, padding: 16, marginTop: 16 }} >
            <Box>
                <IconImage color='primary' sx={{ marginHorizontal: "auto", }}
                    width={25} height={25}
                    src={require("assets/icons/upload-icon.png")} />
            </Box>
            <Typography variant='h6'>
                Drag & Drop File Here
            </Typography>
            <Typography variant='h5'>
                or
            </Typography>

            <PrimaryBtn>
                {<Typography variant='h6' color="white">Browse File</Typography>}
            </PrimaryBtn>
        </Box>
    )
}

const HelpQuery = () => {
    const [showPassword, setShowPassword] = useState(true);
    const navigation = useNavigation()



    return (
        <ScrollView>
            <BgCard sx={{
                marginTop: 24,
                borderBottomLeftRadius: 0,
                borderBottomRightRadius: 0,
                // justifyContent: 'center',
                // alignItems: "center"
            }}>

                <Box isRow justify='space-between' >
                    <Box>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                        </TouchableOpacity>
                    </Box>
                    <Typography variant='h1' align='center' text='  How can we help You?' sx={{ flex: 1, marginRight: 24 }} />
                </Box>

                {/* 
                <Typography variant='h1' align='center' sx={{ marginTop: 16 }} >
                    How can we help You?
                </Typography> */}

                <Typography align='center' sx={{ marginTop: 8 }} >
                    Please select from below
                </Typography>
                <LineSepreter height={2} sx={{ marginVertical: 24 }} />

                <Typography variant='h3' color='black' text='Please fill out the form' />

                <InputField
                    placeholder='First Name'
                />

                <InputField
                    placeholder='Last Name'
                />

                <InputField
                    placeholder='Phone No.'
                    keyboardType={
                        Platform.OS === 'ios' ? "number-pad" : "numeric"}
                />

                <InputField
                    placeholder='Company Name'
                />

                <InputField
                    placeholder='Select an Address'
                    isRequired
                />

                <InputField
                    placeholder='Website'
                />

                <InputField
                    placeholder='Business Established Year'
                />

                <InputField
                    placeholder='Annual Revenue'
                />

                <InputDropdown
                    isRequired

                    placeholder='Business Type' options={[
                        { label: "Contractor", value: "Contractor" },
                        { label: "Dealer Showroom", value: "Dealer Showroom" },
                        { label: "Distributor", value: "Distributor" },
                        { label: "Builder", value: "Builder" },
                        { label: "Other", value: "Other" },
                    ]} />

                <InputDropdown
                    isRequired

                    placeholder='Interested Products' options={[
                        { label: "First", value: "first" },
                        { label: "Socond", value: "second" }
                    ]} />

                <InputRadio label='Have you measured your space?' options={[
                    { label: "Yes", value: "yes" },
                    { label: "No", value: "no" }
                ]} />

                <LineSepreter height={1} sx={{ marginTop: 16 }} />


                <InputRadio label='Project Type' options={[
                    { label: "Remodel", value: "remodel" },
                    { label: "New Construction", value: "new-construction" }
                ]} />


                <InputField
                    placeholder='What space needs cabinets?'
                />

                <InputField
                    placeholder='Where did you hear about us?'
                />

                <InputField
                    placeholder='Add questions or details'
                    isRequired
                />

                <UploadBtn />
                <Typography variant='span' color='textPrimary' sx={{ marginTop: 16 }}>Upload supported file (Max15 MB)</Typography>

                <Box sx={{ marginTop: 16 }}>
                    <Typography variant='h4'>Login Information</Typography>

                    <InputField
                        placeholder='Email'
                        keyboardType={"email-address"}
                    />

                    <InputField
                        placeholder='Password'
                        secureTextEntry={showPassword}
                        rightChild={
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                <IconImage width={24} height={24} src={
                                    showPassword
                                        ? require("assets/icons/eye-off.png")
                                        : require("assets/icons/eye.png")
                                } color='neutral' />

                            </TouchableOpacity>
                        }
                    />
                </Box>

                <InputCheckBox textFont='bold' label='I want to subscribe for exclusive offer and sales' sx={{ marginTop: 24 }} />

                <PrimaryBtn label='Send' sx={{ marginTop: 28 }} />

            </BgCard>
        </ScrollView>
    )
}

export default HelpQuery

const styles = StyleSheet.create({})