import React from 'react';
import { View, Text, Button } from 'react-native';
import styles from './Checkout.styles';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

export default function Checkout({ navigation }: any) {
  const items = useSelector((s: RootState) => s.cart.items);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      <Text>Items: {items.length}</Text>
      <Button title="Place order" onPress={() => { navigation.navigate('DrawerHome') }} />
    </View>
  );
}