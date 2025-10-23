import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WhatsappMain from './WhatsappMain';

const Stack = createNativeStackNavigator();

export default function WhatsappStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="WhatsappMain" component={WhatsappMain} options={{ title: 'Whatsapp', headerTitleAlign: 'center' }} />
    </Stack.Navigator>
  );
}
