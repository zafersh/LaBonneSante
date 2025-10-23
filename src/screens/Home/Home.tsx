import React from 'react';
import { View, FlatList, Text, TouchableOpacity } from 'react-native';
import { Product } from '../../types';
import ProductCard from '../../components/ProductCard';
import { useNavigation } from '@react-navigation/native';
import styles from './Home.styles';

// Mock data — replace with API calls (RTK Query / axios) or productsSlice
const PRODUCTS: Product[] = [
  { id: '1', title: 'Sneakers', price: 89.99, description: 'Comfortable shoes' },
  { id: '2', title: 'T-Shirt', price: 19.99, description: 'Organic cotton' },
];

export default function Home() {
  const nav = useNavigation();

  return (
    <View style={styles.container}>
      <FlatList
        data={PRODUCTS}
        keyExtractor={p => p.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => nav.navigate('ProductDetails' as any, { id: item.id })}>
            <ProductCard product={item} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}