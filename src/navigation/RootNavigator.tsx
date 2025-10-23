import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainDrawer from './MainDrawer';
import { Provider } from 'react-redux';
import { store } from '../store';

export default function RootNavigator() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <MainDrawer />
      </NavigationContainer>
    </Provider>
  );
}