import { CommonActions, StackActions, TabActions, useFocusEffect, useNavigation } from '@react-navigation/native';
import Box from 'components/box/box';
import PrimaryBtn from 'components/button/primaryBtn';
import IconImage from 'components/iconImage/iconImage';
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
    title: 'Shop Cabinets',
    // image: require("assets/icons/shop.png"),
    image: <Box sx={{
      backgroundColor: Colors.primary,
      padding: 10,
      borderRadius: 50,
      // margin: 16,
      marginTop: 32,
      alignItems: "center",
      justifyContent: "center"
    }}>
      < IconImage sx={{ tintColor: Colors.white }} width={35} height={35} src={require("../../assets/homeicon/shop.png")} />
    </Box>,
    link: "product-sample",
    screen: "Products"
  },
  // { id: '2', title: 'Kitchen Design', image: require("assets/icons/kitchen-icon.png"), link: "hj" },
  {
    id: '3',
    title: 'Orders History',
    // image: require("assets/icons/order-history-icon.png"), 
    image: <Box sx={{
      backgroundColor: Colors.primary,
      padding: 10,
      borderRadius: 50,
      // margin: 16,
      marginTop: 32,
      alignItems: "center",
      justifyContent: "center"
    }}>
      < IconImage sx={{ tintColor: Colors.white ,marginLeft:1}} width={35} height={35} src={require("../../assets/homeicon/time-sheet.png")} />
    </Box>,
    link: "orders",
    screen: ""
  },
  {
    id: '4',
    title: 'My Quotations',
    // image: require("assets/icons/quotation-icon.png"), 
    image: <Box sx={{
      backgroundColor: Colors.primary,
      padding: 10,
      borderRadius: 50,
      // margin: 16,
      marginTop: 32,
      alignItems: "center",
      justifyContent: "center"
    }}>
      < IconImage sx={{ tintColor: Colors.white }} width={35} height={35} src={require("../../assets/homeicon/invoice.png")} />
    </Box>,
    link: "", screen: "Quotations"
  },
  // {
  //   id: '5',
  //   title: 'FAQ’s',
  //   // image: require("assets/icons/faq-icon.png"), 
  //   image: <Box sx={{
  //     backgroundColor: Colors.primary,
  //     padding: 10,
  //     borderRadius: 50,
  //     // margin: 16,
  //     marginTop: 32,
  //     alignItems: "center",
  //     justifyContent: "center"
  //   }}>
  //     < IconImage sx={{ tintColor: Colors.white }} width={38} height={38} src={require("assets/icons/faq-icon.png")} />
  //   </Box>,
  //   link: "faq",
  //   screen: ""
  // },
  {
    id: '6',
    title: 'Order Samples',
    //  image: require("assets/icons/order-icon.png"),
    image: <Box sx={{
      backgroundColor: Colors.primary,
      padding: 10,
      borderRadius: 50,
      // margin: 16,
      marginTop: 32,
      alignItems: "center",
      justifyContent: "center"
    }}>
      < IconImage sx={{ tintColor: Colors.white ,marginLeft:1}} width={35} height={35} src={require("../../assets/homeicon/random-sampling.png")} />
    </Box>,
    link: "product-sample",
    screen: "Products"
  },
  {
    id: '7',
    title: 'Terms and Conditions',
    url:Config.termsAndConditionUrl,
    // image: require("assets/icons/training-icon.png"), 
    image: <Box sx={{
      backgroundColor: Colors.primary,
      padding: 10,
      borderRadius: 50,
      // margin: 16,
      marginTop: 32,
      alignItems: "center",
      justifyContent: "center"
    }}>
      <IconImage sx={{ tintColor: Colors.white }} width={35} height={35} src={require("../../assets/homeicon/terms.png")} />
    </Box>,
    link: "home",
    screen: ""
  },
];

const Home = () => {
  const { width,fontScale } = useWindowDimensions();
  const navigation = useNavigation();
  const { checkLogin, setCartItems, user } = useGlobalContext()


  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      checkLogin()
      // getCart().then(d => {
      //   console.log("cartData", d?.data?.data?.items)
      //   const cartData = d?.data?.data?.items || []
      //   setCartItems(cartData)
      // })
    });
    return unsubscribe;
  }, [navigation]);


  
  const paddingMobile = width > 415 ? 20 : 22
  const MarginMobile = width > 400 ? 12 : 0

  console.log("user::",user)
  const isCustomer = user?.roles?.includes("customer");

  const filteredData = data.filter(item => {
    console.log("item::",item)
  if (
    isCustomer &&
    (item.title === "My Quotations" || item.title === "Order Samples")
  ) {
    return false;
  }
  return true;
});

  return (
    <ScrollView>
      <View style={{ margin: 16, marginTop: 24 }}>
        <View style={styles.container}>
          {filteredData?.map((item:any) => (

          item.id != 6 ? (
            <TouchableOpacity
              key={item.id}
                onPress={() => {
                  if(!item?.url){
                    if (item?.screen) {
                      navigation.navigate(item?.screen as never)
                      setTimeout(() => {
                        navigation.dispatch(
                          CommonActions.navigate(item?.link)
                        );
                      }, 1)
                     
                      } else {
                      navigation.navigate(item?.link as never)
                    }
                  }else{
                    Linking.openURL(item?.url)
                    .catch((err) => console.error('An error occurred', err));
                  }
                 
              }}
              style={{ ...styles.item, width: ((width / 1) - 28) }}
            >

              {/* <Box
                sx={{ margin: "auto",marginTop:MarginMobile }}
              >
                {item?.image}
              </Box>
              <Box sx={{ margin: "auto" }}>
                <Typography variant='h3' font='bold' sx={{ margin: 16 }}>{item.title}</Typography>
              </Box> */}
              <Box sx={{ flexDirection: "row",
                    alignItems: "center",
                    padding: 8,
                    borderRadius: 10,
                    marginBottom: 1,}}>
                  <View style={{ marginTop:MarginMobile-10 ,marginLeft:30, height:91,justifyContent: "center", alignItems: "center"}}>
                    {item?.image}
                  </View>
                <Typography variant='h3' font='bold' sx={{ marginTop: 25 , flex: 1, textAlign: "center",marginRight:item.title==="Terms and Conditions"?1:35 }}>{item.title}</Typography>
              </Box>
            </TouchableOpacity>
            ) : (
                
              <>
               
                <TouchableOpacity
                key={item.id}

                style={{ ...styles.item, width: ((width / 1) - 24),backgroundColor:"#D3D3D3" }}
                  > 
                  <PrimaryBtn
                    sx={{
                        padding: 6, paddingHorizontal: 2, borderRadius: 4,
                        width: 100,
                        height: 28.8,
                      
                    }}>
                    <Typography variant='h5' color='textTertiary' font='regular' align='center'>Coming Soon</Typography>
                  </PrimaryBtn>
                  {/* <Box
                  sx={{ margin: "auto",marginTop:-15 }}
                  >
                  {item?.image}
                  </Box>
                  
                    <Box sx={{ margin: "auto" }}>
                   
                    <Typography variant='h3' font='bold' sx={{ margin:20}}>{item.title}</Typography>
                  </Box> */}
                  <Box sx={{
                    flexDirection: "row",
                    padding: 16,
                    borderRadius: 10,
                    marginBottom: 20,
                    }}>
                      <View style={{ marginTop:-30,marginLeft:20 }}>
                        {item?.image}
                      </View>
                      <Typography variant='h3' font='bold' sx={{flex: 1, textAlign: "center",marginTop: 19,marginRight:35}}>
                        {item.title}
                      </Typography>
                  </Box>
                </TouchableOpacity>
              </>
              
        )
      ))}
        </View>
      </View>
      
      <PrimaryBtn sx={{ marginHorizontal: 16, padding:  (Platform.OS == "ios"? 20 :paddingMobile), marginTop: 8,marginBottom:22 }}
        handlePress={() => navigation.navigate("Products")}>

        <Box isRow justify='center'>
          <Typography variant='h1' font='bold' color='textTertiary'>Shop Now</Typography>
          <IconImage color='white' width={38} height={30} sx={{ marginTop: 4 }} src={require("assets/icons/contineu-shopping-2.png")} />
        </Box>
      </PrimaryBtn>
    </ScrollView>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  item: {
    height: 140,
    backgroundColor: "#FFFFFF",
    alignSelf: 'center',
    borderRadius: 9,
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexBasis: "auto",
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

export default Home;