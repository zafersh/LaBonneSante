import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useAppDispatch } from '../../store';
import { addToCart } from '../../store/slices/cartSlice';
import { HomeStackParamList } from '../Home/HomeStack';
import styles from './ProductDetails.styles';

type ProductDetailsRouteProp = RouteProp<HomeStackParamList, 'ProductDetails'>;

export default function ProductDetails() {
  const route = useRoute<ProductDetailsRouteProp>();
  const { product } = route.params;
  const dispatch = useAppDispatch();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 24 }}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />

      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <Text style={styles.description}>{product.description}</Text>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => dispatch(addToCart(product))}
        >
          <Text style={styles.buttonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}