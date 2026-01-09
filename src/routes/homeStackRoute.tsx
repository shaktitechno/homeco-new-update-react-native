
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from 'screens/appScreens/home';
import QuotationListing from 'screens/appScreens/quotationListing';
import Faq from 'screens/appScreens/faq';
import Orders from 'screens/appScreens/orderListing';
import OrderDetail from 'screens/appScreens/orderDetail';

const Stack = createNativeStackNavigator();

const HomeStackRoute = ({ route = { params: { intialRoute: "" } } }) => {

  return (

    <Stack.Navigator
      initialRouteName={"home"}
      screenOptions={{
        gestureEnabled: true,
        headerShown: false,
        
      }}>
      <Stack.Screen name="home"
        component={Home}
      />
      <Stack.Screen name="orders" component={Orders} />
      {/* <Stack.Screen name="create-quotation" component={QuotationListing} /> */}
      <Stack.Screen name="faq" component={Faq} />
      <Stack.Screen name="order-detail" component={OrderDetail} />
    </Stack.Navigator>)

}

export default HomeStackRoute