import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, Button } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '../../store';
import { removeFromCart, clearCart, updateQuantity } from '../../store/slices/cartSlice';
import styles from './Cart.styles';

export default function Cart({ navigation }: any) {
  const items = useSelector((state: RootState) => state.cart.items);
  const dispatch = useAppDispatch();

  const total = items.reduce((sum, it) => sum + it.price * it.quantity, 0);

  const renderItem = ({ item }: any) => (
    <View style={styles.itemContainer}>
      {item.image ? (
        <Image source={{ uri: item.image }} style={styles.itemImage} />
      ) : (
        <View style={styles.placeholderImage}>
          <Text style={styles.placeholderText}>No Image</Text>
        </View>
      )}

      <View style={styles.itemDetails}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>

        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() =>
              dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
            }
            disabled={item.quantity <= 1}
          >
            <Text style={styles.quantityText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.quantityValue}>{item.quantity}</Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() =>
              dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
            }
          >
            <Text style={styles.quantityText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => dispatch(removeFromCart(item.id))}>
          <Text style={styles.removeText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>Your cart is empty</Text>}
        contentContainerStyle={items.length === 0 && styles.emptyContainer}
      />

      {items.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.totalText}>Total: ${total.toFixed(2)}</Text>
          <View style={styles.footerButtons}>
            <Button title="Checkout" onPress={() => navigation.navigate('Checkout')} />
            <Button title="Clear" color="red" onPress={() => dispatch(clearCart())} />
          </View>
        </View>
      )}
    </View>
  );
}