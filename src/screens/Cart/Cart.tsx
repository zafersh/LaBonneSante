import React from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '../../store';
import { removeFromCart, updateQuantity, clearCart } from '../../store/slices/cartSlice';
import styles from './Cart.styles';

export default function Cart({ navigation }: any) {
  const items = useSelector((s: RootState) => s.cart.items);
  const dispatch = useAppDispatch();
  const total = items.reduce((s, it) => s + it.price * it.quantity, 0);

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.title} x {item.quantity}</Text>
            <Button title="Remove" onPress={() => dispatch(removeFromCart(item.id))} />
          </View>
        )}
        ListEmptyComponent={<Text>Your cart is empty</Text>}
      />
      <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
      <Button title="Checkout" onPress={() => navigation.navigate('Checkout')} />
      <Button title="Clear" onPress={() => dispatch(clearCart())} />
    </View>
  );
}