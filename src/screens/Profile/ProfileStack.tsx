import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileMain from './ProfileMain';

const Stack = createNativeStackNavigator();

export default function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProfileMain" component={ProfileMain} options={{ title: 'My Profile', headerTitleAlign: 'center' }} />
    </Stack.Navigator>
  );
}
