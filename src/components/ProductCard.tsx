import React from 'react';
import { View, Text } from 'react-native';
import { Product } from '../types';
import styles from './ProductCard.styles';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{product.title}</Text>
      <Text>{product.description}</Text>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
    </View>
  );
}