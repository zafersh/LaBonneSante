import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Cart from './Cart';

const Stack = createNativeStackNavigator();

export default function CartStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CartMain" component={Cart} options={{ title: 'Cart', headerTitleAlign: 'center' }} />
    </Stack.Navigator>
  );
}
