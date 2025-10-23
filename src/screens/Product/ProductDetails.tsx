import React from 'react';
import { View, Text, Button } from 'react-native';
import { useRoute } from '@react-navigation/native';
import styles from './ProductDetails.styles';
import { useAppDispatch } from '../../store';
import { addToCart } from '../../store/slices/cartSlice';

// In real app, fetch product by id (RTK Query or axios)
export default function ProductDetails() {
  const route = useRoute();
  const { id } = (route.params as any) || {};
  const dispatch = useAppDispatch();

  const product = { id: id || '1', title: 'Example', price: 49.99, description: 'Example product' };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{product.title}</Text>
      <Text>{product.description}</Text>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      <Button title="Add to cart" onPress={() => dispatch(addToCart(product))} />
    </View>
  );
}