import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTabs from './BottomTabs';
import Checkout from '../screens/Checkout/Checkout';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TouchableOpacity } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import Ionicons from '@react-native-vector-icons/ionicons';

const Drawer = createDrawerNavigator();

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

export default function MainDrawer() {
    const navigation = useNavigation();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer.Navigator initialRouteName="DrawerHome">
        <Drawer.Screen name="DrawerHome"  component={BottomTabs} options={{ headerShown: false, drawerLabel: "Home" }} />
        <Drawer.Screen name="Checkout" component={Checkout} options={{ headerLeft: () => renderHeaderMenuButton(navigation), }} />
      </Drawer.Navigator>
    </GestureHandlerRootView>
  );
}