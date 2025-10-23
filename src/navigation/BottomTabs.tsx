import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStack from '../screens/Home/HomeStack';
import CategoriesStack from '../screens/Categories/CategoriesStack';
import WhatsappStack from '../screens/Whatsapp/WhatsappStack';
import ProfileStack from '../screens/Profile/ProfileStack';
import CartStack from '../screens/Cart/CartStack';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@react-native-vector-icons/ionicons';

type HomeStackParamList = {
  HomeMain: undefined;
  ProductDetails: { id: string };
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<HomeStackParamList>();


export default function BottomTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size ?? 24} color={color ?? '#222'} style={{ alignSelf: 'center' }} />
          ),
        }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoriesStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid" size={size ?? 24} color={color ?? '#222'} style={{ alignSelf: 'center' }} />
          ),
        }}
      />
      <Tab.Screen
        name="Whatsapp"
        component={WhatsappStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="logo-whatsapp" size={size ?? 24} color={color ?? '#222'} style={{ alignSelf: 'center' }} />
          ),
        }}
      />
      <Tab.Screen
        name="My Profile"
        component={ProfileStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size ?? 24} color={color ?? '#222'} style={{ alignSelf: 'center' }} />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart" size={size ?? 24} color={color ?? '#222'} style={{ alignSelf: 'center' }} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}