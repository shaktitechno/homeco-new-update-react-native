
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductSample from 'screens/appScreens/productSample';
import ProductFilter from 'screens/appScreens/productFilter';
import ProductList from 'screens/appScreens/productList';
import ProductDetail from 'screens/appScreens/productDetail';

const Stack = createNativeStackNavigator();

const ProductStackRoute = ({ route = { params: { intialRoute: "" } } }) => {

    return (
        <Stack.Navigator
            initialRouteName={"product-sample"}
            screenOptions={{
                gestureEnabled: true,
                headerShown: false,
            }}>
     
            <Stack.Screen name="product-sample" component={ProductSample} />
            <Stack.Screen name="product-filter" component={ProductFilter} />
            <Stack.Screen name="product-list" component={ProductList} />
            <Stack.Screen name="product-detail" component={ProductDetail} />
        </Stack.Navigator>)

}

export default ProductStackRoute