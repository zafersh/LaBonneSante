import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CategoriesMain from './CategoriesMain';

const Stack = createNativeStackNavigator();

export default function CategoriesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="CategoriesMain" component={CategoriesMain} options={{ title: 'Categories', headerTitleAlign: 'center' }} />
    </Stack.Navigator>
  );
}
