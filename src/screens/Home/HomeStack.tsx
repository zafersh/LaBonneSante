import React from 'react';
import Home from './Home';
import ProductDetails from '../Product/ProductDetails';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { TouchableOpacity } from 'react-native';
import { Product } from '../../types';

export type HomeStackParamList = {
  HomeProducts: undefined;
  ProductDetails: { product: Product };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

function HeaderMenuButton({ navigation }: { navigation: any }) {
  return (
    <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())} style={{ paddingHorizontal: 16 }}>
      <Ionicons name="menu" size={24} />
    </TouchableOpacity>
  );
}

function renderHeaderMenuButton(navigation: any) {
  return <HeaderMenuButton navigation={navigation} />;
}

export default function HomeStack() {
  const navigation = useNavigation();

  return (
    <Stack.Navigator screenOptions={{headerBackButtonDisplayMode: 'minimal',}}>
      <Stack.Screen
        name="HomeProducts"
        component={Home}
        options={{
          title: 'LaBonneSante',
          headerLeft: () => renderHeaderMenuButton(navigation),
        }}
      />
      <Stack.Screen name="ProductDetails" component={ProductDetails} options={{ title: 'Product' }} />
    </Stack.Navigator>
  );
}
