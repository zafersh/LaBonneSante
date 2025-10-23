import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/Home/Home';
import Cart from '../screens/Cart/Cart';
import ProductDetails from '../screens/Product/ProductDetails';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { TouchableOpacity } from 'react-native';

type HomeStackParamList = {
  HomeMain: undefined;
  ProductDetails: { id: string };
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<HomeStackParamList>();

function HomeStack() {
  const navigation = useNavigation();

  const screenOptions = {
    headerTitleAlign: 'center' as const,
  };

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="HomeMain"
        component={Home}
        options={{
          title: 'LaBonneSante',
          headerLeft: () => (
            <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())} style={{ paddingHorizontal: 16 }}>
                <Ionicons name="menu" size={20} />
              {/* <Ionicons name="menu" size={24} /> */}
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen name="ProductDetails" component={ProductDetails} options={{ title: 'Product' }} />
    </Stack.Navigator>
  );
}

export default function BottomTabs() {
  return (
    <Tab.Navigator initialRouteName="Home">
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size ?? 24} color={color ?? '#222'} />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={Cart}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart" size={size ?? 24} color={color ?? '#222'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}