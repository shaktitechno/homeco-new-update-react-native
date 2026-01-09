
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from 'screens/appScreens/home';
import Cart from 'screens/appScreens/cart';
import SaveProject from 'screens/appScreens/saveProject';
import CreatProject from 'screens/appScreens/createProject';
import SelectPlan from 'screens/appScreens/selectPlan';
import PremiumDesign from 'screens/appScreens/premiumDesign';
import ProductSample from 'screens/appScreens/productSample';
import ProductFilter from 'screens/appScreens/productFilter';
import ProductList from 'screens/appScreens/productList';
import MyCart from 'screens/appScreens/myCart';
import ProductDetail from 'screens/appScreens/productDetail';
import BillingAddress from 'screens/appScreens/billingAddress';
import ShippingMethod from 'screens/appScreens/shippingMethod';
import PaymentInfo from 'screens/appScreens/paymentInfo';
import Profile from 'screens/appScreens/myProfile';
import Orders from 'screens/appScreens/orderListing';
import OrdersSuccess from 'screens/appScreens/orderSuccess';
import OrderPlace from 'screens/appScreens/orderPlace';
import HelpQuery from 'screens/appScreens/helpQuery';
import Addresses from 'screens/appScreens/addresses';
import ShippingAddress from 'screens/appScreens/shippingAddress';
import AccountDetails from 'screens/appScreens/accountDetails';
import { tabRouteList } from './appTabRoute';
import QuotationListing from 'screens/appScreens/quotationListing';
import { ParamListBase, RouteProp } from '@react-navigation/native';
import Faq from 'screens/appScreens/faq';
import OrderDetail from 'screens/appScreens/orderDetail';
import ChangePassword from 'screens/appScreens/changePassword';

const Stack = createNativeStackNavigator();

const AppScreenRoute = ({ route = { params: { intialRoute: "" } } }) => {

  return (

    <Stack.Navigator
      initialRouteName={
        route.params.intialRoute ??
        "home"
        // "create-quotation"
      }
      screenOptions={{
        gestureEnabled: true,
        headerShown: false,
      }}>
      <Stack.Screen name="home"
        component={Home}
      />
      <Stack.Screen name="save-project"
        component={SaveProject}
      />
      <Stack.Screen name="create-project"
        component={CreatProject}
      />
      <Stack.Screen name="cart" component={Cart} />
      <Stack.Screen name="select-plan" component={SelectPlan} />
      <Stack.Screen name="help-query" component={HelpQuery} />
      <Stack.Screen name="premium-design" component={PremiumDesign} />
      <Stack.Screen name="product-sample" component={ProductSample} />
      <Stack.Screen name="product-filter" component={ProductFilter} />
      <Stack.Screen name="product-list" component={ProductList} />
      <Stack.Screen name="My Cart" component={MyCart} />
      <Stack.Screen name="product-detail" component={ProductDetail} />
      <Stack.Screen name="billing-address" component={BillingAddress} />
      <Stack.Screen name="shipping-method" component={ShippingMethod} />
      <Stack.Screen name="payment-info" component={PaymentInfo} />
      <Stack.Screen name="profile" component={Profile} />
      <Stack.Screen name="orders" component={Orders} />
      <Stack.Screen name="order-place" component={OrderPlace} />
      <Stack.Screen name="order-success" component={OrdersSuccess} />
      <Stack.Screen name="addresses" component={Addresses} />
      <Stack.Screen name="shipping-address" component={ShippingAddress} />
      <Stack.Screen name="account-detail" component={AccountDetails} />
      <Stack.Screen name="change-password" component={ChangePassword} />
      <Stack.Screen name="create-quotation" component={QuotationListing} />
      <Stack.Screen name="faq" component={Faq} />
      <Stack.Screen name="order-detail" component={OrderDetail} />

    </Stack.Navigator>)

}

export default AppScreenRoute