import React from 'react';
import { View, Text, Image } from 'react-native';
import { Product } from '../types';
import styles from './ProductCard.styles';

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
      <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
    </View>
  );
}