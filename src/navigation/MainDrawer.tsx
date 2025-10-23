import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTabs from './BottomTabs';
import Checkout from '../screens/Checkout/Checkout';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Drawer = createDrawerNavigator();

export default function MainDrawer() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer.Navigator initialRouteName="HomeTabs">
        <Drawer.Screen name="HomeTabs" component={BottomTabs} options={{ headerShown: false }} />
        <Drawer.Screen name="Checkout" component={Checkout} />
      </Drawer.Navigator>
    </GestureHandlerRootView>
  );
}