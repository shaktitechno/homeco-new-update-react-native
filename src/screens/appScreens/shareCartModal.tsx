import { Alert, Button, Dimensions, FlatList, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import BgCard from 'components/card/bgCard'
import Typography from 'components/typography/typography'
import InputField from 'components/input/inputField'
import PrimaryBtn from 'components/button/primaryBtn'
import Box from 'components/box/box'
import RBSheet from 'react-native-raw-bottom-sheet'
import IconImage from 'components/iconImage/iconImage'
import LineSepreter from 'components/sepreter/lineSepreter'
import MyQuotation from 'sections/myQuotation'
import InputDropdown from 'components/input/inputDropdown'
import CollapsibleViewPlusMines from 'components/collapseView/collapsViewPlus'
import { useNavigation } from '@react-navigation/native'
import { useQuery } from '@tanstack/react-query'
import { quotationItems, quotationList } from 'httpApi/apiRequest'
import QuotationListCard from 'sections/quotationListCard'
import Loader from 'sections/loader'
import Colors from 'constants/colors'
import SecondryBtn from 'components/button/secondryBtn'
import InputCheckBox from 'components/input/inputChackBox'
import { useGlobalContext } from 'context/globleContaxt'
import { useField } from 'formik'

const ShareCartModal = ({ visible, setVisible, module , setmail}) => { 
    const closeModal = () => {
        setVisible(false); // Close the modal by setting the visibility state to false
    };
    
    const [email, setEmail] = useState<string>(''); // State for the input field
    const [error, seterror] = useState<string>(''); // State for the input field
    const [emails, setEmails] = useState<string[]>([]); // State to store valid emails
    const [yourself, setyourself] = useState(false); // State for the yourself

    const { user } = useGlobalContext()

    useEffect(() => {
      
        if (user?.email) {
            // setEmails((prevEmails) => {
            //     if (!prevEmails.includes(user.email.toLowerCase())) {
            //         return [...prevEmails, user.email.toLowerCase()];
            //     }
            //     return prevEmails;
            // });
            // setyourself(true);
        }
    }, [user]);
   

    const handleChange = (email: string) => {
        setEmail(email)
    };
    // Email validation function
    const isValidEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleAddEmail = (): void => {
        if (!isValidEmail(email)) {
            seterror("Please enter a valid email address.")
            return;
        }

        if (emails.includes(email.toLowerCase())) {
            seterror('This email address is already added.')
            return;
        }

        // Add valid email to the list
        setEmails((prevEmails) => [...prevEmails, email.toLowerCase()]);
        setEmail(''); // Clear the input field
        seterror(''); // Clear the input field
    };
    
    const handleRemoveEmail = (emailToRemove: string): void => {
        setEmails((prevEmails) => {
            if (user?.email.toLocaleLowerCase() === emailToRemove.toLocaleLowerCase() ) {
                setyourself(false);
            }
            return prevEmails.filter((item) => item !== emailToRemove.toLocaleLowerCase() );
        });
    };


    const handleChangeBox = (emailToRemove: string): void => {
        
        if (emailToRemove) {
            if (!user?.email) return;
            
            setEmails((prevEmails) => {
                if (prevEmails.includes(user?.email.toLowerCase())) {
                    setyourself(false);
                    return prevEmails.filter((email) => email !== user?.email.toLowerCase());
                } else {
                    setyourself(true);
                    return [...prevEmails, user?.email.toLowerCase()];
                }
            });
        }
    };


   
    
    const handleSubmit = () => {
               
        if (emails.length == 0) {
            seterror('Please enter email address')           
            return;
        }
        setmail(emails)
        setEmails([])
        if (user?.email) {
            setEmails((prevEmails) => {
                if (!prevEmails.includes(user.email.toLowerCase())) {
                    return [...prevEmails, user.email.toLowerCase()];
                }
                return prevEmails;
            });
            setyourself(true);
        }
        if (emails.length > 0) {
            seterror("")
        }
    }
    
    return (
        <Modal
          animationType="slide"  // You can change it to 'fade' or 'none' as well
          transparent={true}     // Makes the background transparent
          visible={visible}
          onRequestClose={closeModal} // Android back button support
        >
            <Box
                sx={{
                    flex: 1,
                    backgroundColor: "rgba(52, 52, 52, 0.6)",
                    borderStyle: "solid",
                }}>
                <BgCard sx={{
                    marginTop: 64,
                    padding: 0,
                    flex: 1,
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0,
                    
                }}>
                    <Box>
        
                        <Box sx={{ padding: 16 }}>
                            <Box isRow sx={{ marginTop: 4, }}>
                                <Typography variant='h3' font='bold'>Type email address to send {module}</Typography>
                                <TouchableOpacity style={{ marginLeft: "auto" }} onPress={closeModal}>
                                    <IconImage width={24} height={24} sx={{ marginLeft: "auto" }} src={require("assets/icons/cross-icon.png")} />
                                </TouchableOpacity>
                            </Box>
                            <Box isRow sx={{ marginTop: 8 }}>
                                <Typography variant='h5'>Tap the plus button to send a quote or add multiple recipients. </Typography>
                            </Box>

                            <Box sx={{ padding: 0 , marginTop:15}}>
                                {/* <InputCheckBox
                                label={`Email ${module} to yourself`} // Proper template literal
                                    value={yourself}
                                    handleChange={(e) => handleChangeBox(e)}
                                /> */}
                            </Box>
                        
                            <Box isRow justify='space-between' sx={{ marginTop: 5, }}>
                                <InputField textVariant='h4' isRequired sx={{ width: 280 }} placeholder="Enter email address" handleChange={handleChange} keyboardType={'email-address'} value={ email} />
                                    <PrimaryBtn isSubmitting={false}
                                        sx={{
                                            padding: 6, borderRadius: 4,
                                            width: 75,
                                            height: 45,
                                            marginTop: 10,
                                            justifyContent: 'center',
                                            alignItems:"center"
                                        
                                    }}
                                    
                                    handlePress={handleAddEmail} >
                                        <IconImage width={20} height={20} src={require("assets/icons/plus.png")} color='white'/>
                                </PrimaryBtn>
                            </Box>

                            <Box isRow sx={{ marginTop: 4, }}>
                                <Typography variant='h5' sx={{color:'red'}}>{ error }</Typography>
                                
                            </Box>

                            <FlatList
                                data={emails}
                                keyExtractor={(item, index) => index.toString()}
                                renderItem={({ item }) => (
                                    <View style={styles.emailRow}>
                                        <Typography variant='h5'>{item.length > 40 ? item.substring(0, 40) + "..." : item}</Typography>
                                        <TouchableOpacity onPress={() => handleRemoveEmail(item)}>
                                            <Typography variant='h5' sx={styles.removeText}>Remove</Typography>
                                        </TouchableOpacity>
                                    </View>
                                )}
                                style={styles.emailList}
                            />        
                        </Box>
                    
                    </Box>
                    {/* Display list of valid emails */}
                
                    <Box isRow justify='space-between' sx={{ marginTop: 16, position:'absolute', bottom:10, padding:16}}>
                        <PrimaryBtn isSubmitting={false}
                            sx={{
                                padding: 6, borderRadius: 4,
                                width: "100%",
                                height: 45,
                                marginTop: 10,
                                justifyContent: 'center',
                                alignItems:"center"
                            }}
                            handlePress={handleSubmit}>
                            <Typography variant='h2' sx={{ color: "#ffff", textTransform: 'capitalize' }}>Send { module }</Typography>
                        </PrimaryBtn>
                    </Box>
                </BgCard>
            </Box>
        </Modal>
      );
}

export default ShareCartModal

const styles = StyleSheet.create({
    modalBackground: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    },
    modalContainer: {
      width: 300,
      padding: 20,
      backgroundColor: 'white',
      borderRadius: 10,
      alignItems: 'center',
    },
    modalText: {
      marginBottom: 20,
      fontSize: 18,
    },
    emailList: {
        marginTop: 16,
        height:450
    },
    emailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    emailItem: {
        fontSize: 16,
    },
    removeText: {
        color: '#E74521',
       
    },
  });