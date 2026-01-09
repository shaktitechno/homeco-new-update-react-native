import { CommonActions, StackActions, TabActions, useFocusEffect, useNavigation } from '@react-navigation/native';
import Box from 'components/box/box';
import PrimaryBtn from 'components/button/primaryBtn';
import IconImage from 'components/iconImage/iconImage';
import AuthLayout from 'components/layout/authLayout';
import Typography from 'components/typography/typography';
import Config from 'config';
import Colors from 'constants/colors';
import { useGlobalContext } from 'context/globleContaxt';
import { getCart } from 'httpApi/apiRequest';
import { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, useWindowDimensions, Image, Platform , Linking} from 'react-native';

const data = [
  {
    id: '1',
    header:'Start',
    title: 'SHOPPING TODAY',
    // image: require("assets/icons/shop.png"),
    image: <Box sx={{
      // backgroundColor: Colors.primary,
      padding: 8,
      borderRadius: 50,
      // margin: 16,
      marginTop: 10,
      alignItems: "center",
      justifyContent: "center"
    }}>
      < IconImage disableTint sx={{  }} width={60} height={60} src={require("../../assets/images/bag.png")} />
    </Box>,
    link: "product-sample",
    screen: "Products"
  },

  {
    id: '2',
    header:"Are you a",
    title: 'DEALER / TRADE PROFESSIONAL?',
    // image: require("assets/icons/order-history-icon.png"), 
    image: <Box sx={{
      // backgroundColor: Colors.primary,
      padding: 8,
      borderRadius: 50,
      // margin: 16,
      marginTop: 10,
      alignItems: "center",
      justifyContent: "center"
    }}>
      < IconImage disableTint sx={{ }} width={60} height={60} src={require("../../assets/images/dealing.png")} />
    </Box>,
    link: "orders",
    screen: ""
  },
  
];

const SignupOpt = () => {
  const { width,fontScale } = useWindowDimensions();
  const navigation = useNavigation();
  const { checkLogin, setCartItems } = useGlobalContext()


  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      checkLogin()
    
    });
    return unsubscribe;
  }, [navigation]);

  const MarginMobile = width > 400 ? 12 : 0
  return (
    <AuthLayout>
      <View style={styles.container}>
        {data?.map((item:any) => (
          <Box sx={{
            padding: 16,
            borderRadius: 10,
            marginBottom: 4,
            alignItems:"center",
            justifyContent: "center",
            borderColor:"#D3D3D3",
            borderWidth:1,
            width:350 - (fontScale * MarginMobile),
            }}>
              <Typography variant='h3' font='bold' sx={{ textAlign: "center",marginTop: 10}}>
                {item.header}
              </Typography>
              
              <Typography variant='h3' font='bold' sx={{ textAlign: "center",marginTop: 10,}}>
                {item.title}
              </Typography>
              <View style={{ }}>
                {item?.image}
              </View>
              <PrimaryBtn 
                handlePress={() =>{ 
                      if(item.id === "1"){
                        navigation.navigate("shopping-today-signup" as never)
                        
                      } else{
                        navigation.navigate("signup" as never)
                      }
                }}
                label='Register'
                sx={{ marginTop: 28, width: "100%", padding: 10 }} />                     
          </Box>
        ))}
      </View>
    </AuthLayout>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'center',
  },
  item: {
    // height: 140,
    backgroundColor: "#FFFFFF",
    // alignSelf: 'center',
    borderRadius: 9,
    // justifyContent: "center",
    alignItems: "center",
    // flexBasis: "auto",
  },
  imageWrap: {
    backgroundColor: Colors.primary,
    padding: 8,
    borderRadius: 50,
    margin: 16,
    alignItems: "center",
    justifyContent: "center"
  }
});

export default SignupOpt;