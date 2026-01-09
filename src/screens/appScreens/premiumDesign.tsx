import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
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

const UploadBtn = () => {
    return (
        <Box isRow justify='space-between' sx={{ borderRadius: 10, borderColor: Colors.primary, borderStyle: "dashed", borderWidth: 1, padding: 16, marginTop: 16 }} >
            <Box>
                <IconImage color='primary' sx={{ marginHorizontal: "auto", }}
                    width={20} height={20}
                    src={require("assets/icons/shop.png")} />
            </Box>

            <Typography variant='h6'>
                drag & drop file here
            </Typography>
            <Typography variant='h5'>
                or
            </Typography>
            <PrimaryBtn>
                {<Typography variant='h6' color="white">Browse file</Typography>}
            </PrimaryBtn>
        </Box>
    )
}

const PremiumDesign = () => {

    return (
        <ScrollView>
            <View style={{ marginHorizontal: 16, marginTop: 26 }}>
                <BgCard sx={{
                    marginTop: 24,
                }}>

                    <Box justify='center' sx={{
                        marginHorizontal: "auto", borderRadius: 60, borderWidth: 1, padding: 12,
                        borderColor: Colors.inputBorderPrimary,
                        height: 80,
                        width: 80,
                    }}>
                        <IconImage color='primary' sx={{ marginHorizontal: "auto", }}
                            width={50} height={50}
                            src={require("assets/icons/shop.png")} />
                    </Box>
                    <Typography variant='h3' color='textPrimary' align='center' sx={{ marginHorizontal: 32, marginTop: 16 }} >
                        Premium Design
                    </Typography>

                    <LineSepreter height={2} sx={{ marginVertical: 24 }} />

                    <Typography variant='h3' color='black' text='Please fill out the form' />

                    <InputField
                        label='Name'
                        isRequired
                    />

                    <InputField
                        label='Phone Number'
                        isRequired
                        keyboardType={
                            Platform.OS === 'ios' ? "number-pad" : "numeric"}
                    />

                    <InputField
                        label='Email'
                        isRequired
                        keyboardType={"email-address"}
                    />

                    <Typography variant='h4' sx={{ marginTop: 16 }}>
                        Upload your logo here if you would like it added to the final design presentation*
                    </Typography>

                    <Typography variant='span' color='textPrimary' sx={{ marginTop: 8 }}>
                        accepted file types: jpg, png pdf, max file size 2 MB
                    </Typography>

                    <UploadBtn />

                    <InputField
                        label='What cabinet brand and style?'
                        isRequired
                    />

                    <InputField
                        label='What is the ceiling height?'
                        isRequired
                    />

                    <InputField
                        label='What is the upper cabinet height?'
                        isRequired
                    />

                    <InputRadio label='Do you want any moldings (explain what you want)?' options={[
                        { label: "Yes", value: "yes" },
                        { label: "No", value: "no" }
                    ]} />

                    <InputField
                        label='What are the appliance sizes?'
                        isRequired
                    />

                    <InputField
                        label='Are there any special features you want?'
                        isRequired
                    />

                    <Typography variant='h6' sx={{ marginTop: 16 }}>
                        To provide you with an accurate design we will need these measurements and details clearly shown on your provided floor plan and/or wall view drawing
                    </Typography>

                    <Box sx={{ marginTop: 16 }}>
                        <Typography variant='h6' color='black'>
                            {`\u2022`}  Appliance locations
                        </Typography>
                        <Typography variant='h6' color='black' sx={{ marginTop: 12 }}>
                            {`\u2022`}  Sink location
                        </Typography>

                        <Typography variant='h6' color='black' sx={{ marginTop: 12 }}>
                            {`\u2022`}  Special cabinet locations (pantries, base microwave, farm sink base, etc.)
                        </Typography>

                        <Typography variant='h6' color='black' sx={{ marginTop: 12 }}>
                            {`\u2022`}  Door and window locations
                        </Typography>

                        <Typography variant='h6' color='black' sx={{ marginTop: 12 }}>
                            {`\u2022`}  Plumbing locations
                        </Typography>

                        <Typography variant='h6' color='black' sx={{ marginTop: 12 }}>
                            {`\u2022`}  Island location and size
                        </Typography>
                    </Box>
                    <Typography variant='h5' sx={{ marginTop: 16 }}>
                        Upload your floor plans, pictures, & drawings here
                    </Typography>

                    <Typography variant='span' color='textPrimary' sx={{ marginTop: 8 }}>
                        accepted file types: jpg, png pdf, max file size 2 MB
                    </Typography>

                    <UploadBtn />
                    <UploadBtn />
                    <UploadBtn />
                    <UploadBtn />
                    <UploadBtn />
                    <UploadBtn />

                    <Typography variant='h6' sx={{ marginTop: 16 }}>
                        It is your responsibility to verify all details of the design we provide. Technocrats Horizons will not be held liable for any errors resulting from miss-measuring on your end, or providing incorrect dimensions on our plans and designs. We will do our very best to interpret the measurements and plans provided by you and ask questions to clarify as best we can. VERIFY everything is correct before placing your order.
                    </Typography>

                    <InputCheckBox label='I accept the terms of service' />

                    <PrimaryBtn label='Send' sx={{ marginTop: 16 }} />

                </BgCard>
            </View>
        </ScrollView>
    )
}

export default PremiumDesign

const styles = StyleSheet.create({})