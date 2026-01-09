
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View ,Animated} from 'react-native'
import React, { useState,useRef,useEffect } from 'react'
import BgCard from 'components/card/bgCard'
import Typography from 'components/typography/typography'
import LineSepreter from 'components/sepreter/lineSepreter'
import Box from 'components/box/box'
import IconImage from 'components/iconImage/iconImage'
import Colors from 'constants/colors'
// import UserAvatar from 'react-native-user-avatar';
import { useNavigation } from '@react-navigation/native'
import { useGlobalContext } from 'context/globleContaxt'
import TextBtn from 'components/button/textBtn'
import ModalView from 'components/modal/modal'
import PrimaryBtn from 'components/button/primaryBtn'
import SecondryBtn from 'components/button/secondryBtn'
import AsyncStorage from '@react-native-async-storage/async-storage'

const MyProfile = () => {
    const [isLogoutModal, setIsLogoutModal] = useState(false);
    const [isDeleteAccountModal, setIsDeleteAccountModal] = useState(false);
    const navigation = useNavigation()
    const { handleLogout,handleDeleteUser, isLoading,isDelLogged, user } = useGlobalContext()
    const { height } = useWindowDimensions()
    const spinValue = useRef(new Animated.Value(0)).current;
    const isCustomer = user?.roles?.includes("customer");

    useEffect(() => {
      // Create a spinning animation
      Animated.loop(
        Animated.timing(spinValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ).start();
    }, [spinValue]);
  
    // Interpolate the spin value into a string format
    const spin = spinValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg'],
    });

    return (

        <BgCard sx={{
            marginTop: 24,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            padding: 0,
            height: "100%",
            flex: 1
        }}>
            <Box isRow justify='space-between' sx={{ padding: 16 }}>
                <Box>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <IconImage sx={{ tintColor: Colors.black, }} width={24} height={24} src={require("assets/icons/arrow-left-icon.png")} />
                    </TouchableOpacity>
                </Box>
                <Typography variant='h3' align='center' font='bold' text='My Account' sx={{ flex: 1, marginRight: 24 }} />
            </Box>

            <LineSepreter height={1} />
            <Box isRow sx={{ gap: 12, paddingHorizontal: 16 }}>
                {/* <Box sx={{
                    padding: 20,
                    paddingBottom: 20,
                    backgroundColor: '#FFCDC1',
                    borderRadius: 50,
                    borderWidth: 1,
                    borderColor: '#fff',
                }}>
                    <Typography variant='h1' sx={{
                        fontSize: 24,
                    }}
                        color='textPrimary'>Sk</Typography>
                </Box> */}
                {/* <UserAvatar
                    style={{
                        // padding: 20,
                        // paddingBottom: 20,
                        height: 75,
                        width: 75,
                        backgroundColor: '#FFCDC1',
                        borderRadius: 50,
                        // borderWidth: 1,
                        borderColor: '#fff',
                    }}
                    size={70}
                    textColor={Colors.textPrimary}
                    name={user?.displayName}
                /> */}

                <Box>
                    <Typography variant='h3' sx={{ marginTop: 8, flexWrap: "wrap", flex: 1}} font='bold'  >Welcome back {user?.displayName}!</Typography>
                    <Typography variant='h6' sx={{ marginTop: 4 }} color='textNeutral' >{user?.email}</Typography>
                    {/* <Typography variant='h6' sx={{ marginTop: 4 }} color='textNeutral' >Florida,FL</Typography> */}
                    <TouchableOpacity onPress={() => navigation.navigate("account-detail" as never)}>
                        <Typography variant='h6' sx={{ marginTop: 8 }} color='primary'>Edit</Typography>
                    </TouchableOpacity>
                </Box>
            </Box>
            <Typography variant='h3' font='bold' sx={{ marginTop: 32, paddingHorizontal: 16 }}>Dashboard</Typography>

            <ScrollView style={{ flex: 1 }}>
                <Box sx={{ borderColor: Colors.neutral, borderWidth: 1, marginTop: 12, padding: 12, borderRadius: 6, marginHorizontal: 16 }}>
                    <TouchableOpacity onPress={() => navigation.navigate("orders" as never)}>

                        <Box isRow sx={{}}>
                            <Typography variant='h5'>Orders</Typography>
                            <IconImage width={24} height={24} color='neutral' sx={{ marginLeft: "auto" }} src={require("assets/icons/chevron-right-icon.png")} />
                        </Box>
                    </TouchableOpacity>
                    <LineSepreter height={1} sx={{ marginTop: 8 }} />

                    {!isCustomer && (
                        <TouchableOpacity onPress={() => navigation.navigate("Quotations" as never)}>
                            <Box isRow sx={{ marginTop: 4, }}>
                                <Typography variant='h5'>My Quotations</Typography>
                                <IconImage width={24} height={24} color='neutral' sx={{ marginLeft: "auto" }} src={require("assets/icons/chevron-right-icon.png")} />
                            </Box>
                        </TouchableOpacity>
                    )}
                    <LineSepreter height={1} sx={{ marginTop: 8 }} />
                        <TouchableOpacity onPress={() => navigation.navigate("addresses" as never)}>
                            <Box isRow sx={{ marginTop: 4 }}>
                                <Typography variant='h5'>Addresses</Typography>
                                <IconImage width={24} height={24} color='neutral' sx={{ marginLeft: "auto" }} src={require("assets/icons/chevron-right-icon.png")} />
                            </Box>
                        </TouchableOpacity>

                    <LineSepreter height={1} sx={{ marginTop: 8 }} />

                    <TouchableOpacity onPress={() => navigation.navigate("account-detail" as never)}>
                        <Box isRow sx={{ marginTop: 4, }}>
                            <Typography variant='h5'>Account Details</Typography>
                            <IconImage width={24} height={24} color='neutral' sx={{ marginLeft: "auto" }} src={require("assets/icons/chevron-right-icon.png")} />
                        </Box>
                    </TouchableOpacity>

                    <LineSepreter height={1} sx={{ marginTop: 8 }} />

                    <TouchableOpacity onPress={() => navigation.navigate("change-password" as never)}>
                        <Box isRow sx={{ marginTop: 4, }}>
                            <Typography variant='h5'>Change Password</Typography>
                            <IconImage width={24} height={24} color='neutral' sx={{ marginLeft: "auto" }} src={require("assets/icons/chevron-right-icon.png")} />
                        </Box>
                    </TouchableOpacity>

                    <LineSepreter height={1} sx={{ marginTop: 8 }} />

                    <TouchableOpacity onPress={() => setIsDeleteAccountModal(true)}>
                        <Box isRow sx={{ marginTop: 4, }}>
                            {isDelLogged 
                                ? <Animated.View style={{ transform: [{ rotate: spin }] }}>
                                    <ActivityIndicator size="small" color={Colors.primary} style={{ width: 50, }} />
                                 </Animated.View>
                            :<Typography variant='h5' sx={{ paddingVertical: 2 }}>Delete Account</Typography> 
                            }
                        </Box>
                    </TouchableOpacity>

                    <LineSepreter height={1} sx={{ marginTop: 8 }} />
                    <TouchableOpacity onPress={() => {
                        setIsLogoutModal(true)
                        // handleLogout()
                        }}>
                        <Box isRow sx={{ marginTop: 4, }}>
                            {isLoading 
                                ? <Animated.View style={{ transform: [{ rotate: spin }] }}>
                                    <ActivityIndicator size="small" color={Colors.primary} style={{ width: 50, }} />
                                 </Animated.View>
                            :<Typography variant='h5' sx={{ paddingVertical: 2 }}>Logout</Typography> 
                        }
                            {/* <Typography variant='h5' sx={{ paddingVertical: 2 }}>Logout</Typography> */}
                        </Box>
                    </TouchableOpacity>
                </Box>
                
                <Box isRow sx={{ flex: 1, alignItems: "center", flexWrap: "wrap", marginTop: 24, lineHeight: 18, marginHorizontal: 16, alignItems: "center" }}>
                    <Box isRow>
                        <Typography variant='h6' color='textNeutral' sx={{}}>
                            From your account dashboard you can view your  
                        </Typography>
                        <TouchableOpacity onPress={() => navigation.navigate('Account', { screen: 'orders' } as never)} >
                            <Typography color="textPrimary" variant='h6' >
                                recent orders,
                            </Typography>
                        </TouchableOpacity>
                    </Box>

                    <Typography variant='h6' color='textNeutral'>
                        manage your
                    </Typography>
                    <TouchableOpacity onPress={() => navigation.navigate('Account', { screen: 'addresses' } as never)}>
                        <Typography color="textPrimary" variant='h6' > shipping and billing addresses </Typography>
                    </TouchableOpacity>
                    <Typography variant='h6' color='textNeutral'>
                        and
                    </Typography>
                    <TouchableOpacity onPress={() => navigation.navigate('Account', { screen: 'change-password' } as never)}>
                        <Typography color="textPrimary" variant='h6' > edit your </Typography>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('Account', { screen: 'change-password' } as never)}>
                        <Typography color="textPrimary" variant='h6' >password </Typography>
                    </TouchableOpacity>
                    <Typography variant='h6' color='textNeutral'>
                        and
                    </Typography>
                    <TouchableOpacity onPress={() => navigation.navigate('Account', { screen: 'account-detail' } as never)}>
                        <Typography color="textPrimary" variant='h6' > account details.</Typography>
                    </TouchableOpacity>

                </Box>

            </ScrollView>
            <ModalView modalVisible={isLogoutModal} setModalVisible={() => setIsLogoutModal(false)}>
                <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 }}>
                    Are you sure want to logout?
                </Typography>
                <Box isRow justify='center' sx={{ width: "100%", gap: 16, marginTop: 24, marginBottom: 24 }}>
                    <PrimaryBtn handlePress={ async() => {
                        await AsyncStorage.clear()
                        setIsLogoutModal(false)
                         handleLogout()
                         }} sx={{ paddingVertical: 7 }}>
                        <Typography variant='h5' color='textTertiary' sx={{}}>
                            Confirm
                        </Typography>
                    </PrimaryBtn>
                    <SecondryBtn handlePress={() => setIsLogoutModal(false)}>
                        <Typography variant='h5' color='textPrimary' >
                            Cancel
                        </Typography>
                    </SecondryBtn>
                </Box>
            </ModalView>
            <ModalView modalVisible={isDeleteAccountModal} setModalVisible={() => setIsDeleteAccountModal(false)}>
                <Typography variant='h4' align='center' font='bold' sx={{ marginTop: 16, lineHeight: 25 ,padding:6}}>
                Are you sure you want to delete your account? All your data will be lost permanently.
                </Typography>
                <Box isRow justify='center' sx={{ width: "100%", gap: 16, marginTop: 24, marginBottom: 24 }}>
                    <PrimaryBtn handlePress={async () => {
                        setIsDeleteAccountModal(false)
                        handleDeleteUser()
                         }} sx={{ paddingVertical: 7 }}>
                        <Typography variant='h5' color='textTertiary' sx={{}}>
                            Confirm
                        </Typography>
                    </PrimaryBtn>
                    <SecondryBtn handlePress={() => setIsDeleteAccountModal(false)}>
                        <Typography variant='h5' color='textPrimary' >
                            Cancel
                        </Typography>
                    </SecondryBtn>
                </Box>
            </ModalView>
        </BgCard>
    )
}

export default MyProfile

const styles = StyleSheet.create({})