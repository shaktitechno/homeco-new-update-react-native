import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AppScreenRoute from './appScreenRoute';
import { Button, Image } from 'react-native';
import Colors from 'constants/colors';
import IconImage from 'components/iconImage/iconImage';
import Font from 'constants/font';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Typography from 'components/typography/typography';
import { QueryObserver, useQuery, useQueryClient } from '@tanstack/react-query';
import { getCart } from 'httpApi/apiRequest';
import { useEffect, useState } from 'react';
import { useGlobalContext } from 'context/globleContaxt';
import HomeStackRoute from './homeStackRoute';
import ProductStackRoute from './productStackRoute';
import CartStackRoute from './cartStackRoute';
import ProfileStackRoute from './profileStackRoute';
import QuotationListing from 'screens/appScreens/quotationListing';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';


export const tabRouteList = [
    {
        name: "Home",
        comp: HomeStackRoute,
        intialRoute: "home",
        logo: require("assets/icons/sample.png"),
        tabBarIcon: require("assets/icons/home-nav.png"),
        fontIcon:"home"
        // headerRightIcon: require("assets/icons/menu.png")
    },
    {
        name: "Quotations",
        comp: QuotationListing,
        intialRoute: "create-quotation",
        logo: require("assets/icons/sample.png"),
        tabBarIcon: require("assets/icons/coin.png"),
        fontIcon:"file-invoice-dollar"
        // headerRightIcon: require("assets/icons/menu.png")
    },
    {
        name: "Products",
        comp: ProductStackRoute,
        intialRoute: "product-sample",
        logo: require("assets/icons/sample.png"),
        tabBarIcon: require("assets/icons/search-nav.png"),
        fontIcon:"search"
        // headerRightIcon: require("assets/icons/menu.png")
    },
    {
        name: "Cart",
        comp: CartStackRoute,
        intialRoute: "my-cart",
        logo: require("assets/icons/sample.png"),
        tabBarIcon: require("assets/icons/cart-nav-bottom.png"),
        tabBarBadge: (count: number) => (count),
        fontIcon:"cart-plus"
        // headerRightIcon: require("assets/icons/menu.png")
    },
    {
        name: "Account",
        comp: ProfileStackRoute,
        intialRoute: "profile",
        logo: require("assets/icons/sample.png"),
        tabBarIcon: require("assets/icons/user-nav.png"),
        fontIcon:"user"
        // headerRightIcon: require("assets/icons/menu.png")
    }
]


const AppTabRoute = () => {
    const Tab = createBottomTabNavigator();
    const insets = useSafeAreaInsets();
    const queryClient = useQueryClient()
    const [cartCount, setCartCount] = useState(0) 
  const {  user } = useGlobalContext()
  const isCustomer = user?.roles?.includes("customer");
  
    const { data } = useQuery({
        queryKey: ["myCart"],
        queryFn: () => getCart().then(d => d.data.data),
    })
    useEffect(() => {

        if (data?.items != undefined) {
            const totalQuantity = data?.items.reduce((total, item) => Number(total) + Number(item.quantity), 0);
            console.log("totalQuantity :",totalQuantity);
            setCartCount(totalQuantity);
        }
        
        const observer = new QueryObserver<[]>(queryClient, { queryKey: ["myCart"] })
        const unsubscribe = observer.subscribe(result => {
            if (result.data) {
                
            
                if (result?.data?.items != undefined) {
                    const totalQuantitys = result?.data?.items.reduce((total, item) => Number(total) + Number(item.quantity), 0);
                   
                    setCartCount(totalQuantitys);
                }
            } 
        })
        return () => {
            unsubscribe()
        }
    }, [])
        const filteredTab = tabRouteList.filter(item => {
        if (isCustomer && item.name === "Quotations") {
            return false;
        }
        return true;
        });

    return (
        <Tab.Navigator
            safeAreaInsets={insets}
            screenOptions={{
                headerShown: true,
                tabBarActiveTintColor: Colors.primary, // Active tab color
                tabBarBadgeStyle: {
                marginLeft: 3.5,
                marginTop: -3.5,
                maxWidth: 24,
                maxHeight: 24,
                fontSize: 12,
                lineHeight: 18,
                alignSelf: "flex-end",
                },
                headerStyle: {},
                headerTitleStyle: {
                fontWeight: "bold",
                },
                tabBarLabelStyle: {
                fontFamily: Font.bold,
                },
                tabBarStyle: {
                borderRadius: 10,
                borderBottomRightRadius: 0,
                borderBottomLeftRadius: 0,
                },
            }}
            >
            {filteredTab?.map((nav) => (
                <Tab.Screen
                key={nav.name}
                initialParams={{ intialRoute: nav.intialRoute }}
                options={{
                    tabBarBadge: nav?.tabBarBadge?.(cartCount > 99 ? "99+" : cartCount),
                    headerTitle: (props) => <></>,
                    headerLeft: () => (
                    <Image source={nav.logo} style={{ marginLeft: 10, height: 33, width: 170 }} />
                    ),
                    headerRight: () => (
                    <IconImage src={nav.headerRightIcon} width={24} height={24} sx={{ marginHorizontal: 16 }} />
                    ),
                    tabBarIcon: ({ color, size }) => (
                    <FontAwesome5
                        name={nav.fontIcon}
                        size={20}
                        color={color} // Pass the color prop to the icon
                        
                    />
                    ),
                    tabBarLabel: ({ focused, color }) => (
                    <Typography
                        variant="span"
                        align="center"
                        color={focused ? "textPrimary" : "textNeutral"}
                        sx={{ paddingBottom: 2 }}
                    >
                        {nav.name}
                    </Typography>
                    ),
                    tabBarBadgeStyle: {
                    borderRadius: 10,
                    fontSize: 10,
                    },
                }}
                name={nav.name}
                component={nav.comp}
                />
            ))}
            </Tab.Navigator>
    )
}

export default AppTabRoute

