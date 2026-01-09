
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BillingAddress from 'screens/appScreens/billingAddress';
import ShippingMethod from 'screens/appScreens/shippingMethod';
import PaymentInfo from 'screens/appScreens/paymentInfo';
import OrdersSuccess from 'screens/appScreens/orderSuccess';
import MyCart from 'screens/appScreens/myCart';
import QuotationListing from 'screens/appScreens/quotationListing';
import Orders from 'screens/appScreens/orders';



const Stack = createNativeStackNavigator();

const CartStackRoute = ({ route = { params: { intialRoute: "" } } }) => {

  return (

    <Stack.Navigator
      initialRouteName={"my-cart"}
      screenOptions={{
        gestureEnabled: true,
        headerShown: false,
      }}>

      <Stack.Screen name="my-cart" component={MyCart} />
      <Stack.Screen name="billing-address" component={BillingAddress} />
      <Stack.Screen name="shipping-method" component={ShippingMethod} />
      <Stack.Screen name="payment-info" component={PaymentInfo} />
      <Stack.Screen name="order-success" component={OrdersSuccess} />
      <Stack.Screen name="create-quotation" component={QuotationListing} />
      <Stack.Screen name="orders" component={Orders} />

    </Stack.Navigator>)

}

export default CartStackRoute