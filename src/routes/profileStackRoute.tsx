
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Profile from 'screens/appScreens/myProfile';
import Orders from 'screens/appScreens/orderListing';
import Addresses from 'screens/appScreens/addresses';
import ShippingAddress from 'screens/appScreens/shippingAddress';
import AccountDetails from 'screens/appScreens/accountDetails';
import OrderDetail from 'screens/appScreens/orderDetail';
import ChangePassword from 'screens/appScreens/changePassword';
import BillingAddress from 'screens/appScreens/billingAddress';
import QuotationListing from 'screens/appScreens/quotationListing';


const Stack = createNativeStackNavigator();

const ProfileStackRoute = ({ route = { params: { intialRoute: "" } } }) => {

  return (

    <Stack.Navigator
      initialRouteName={"profile"}
      screenOptions={{
        gestureEnabled: true,
        headerShown: false,
      }}>
     
      <Stack.Screen name="profile" component={Profile} />
      <Stack.Screen name="orders" component={Orders} />
      <Stack.Screen name="addresses" component={Addresses} />
      <Stack.Screen name="shipping-address" component={ShippingAddress} />
      <Stack.Screen name="billing-address-edit" component={BillingAddress} />
      <Stack.Screen name="account-detail" component={AccountDetails} />
      <Stack.Screen name="change-password" component={ChangePassword} />
      <Stack.Screen name="order-detail" component={OrderDetail} />
      <Stack.Screen name="create-quotation" component={QuotationListing} />

    </Stack.Navigator>)

}

export default ProfileStackRoute