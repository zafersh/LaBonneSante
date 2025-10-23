import React from 'react';
import { View, Text, FlatList, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ProductCard from '../../components/ProductCard';
import styles from './Home.styles';
import { PRODUCTS } from '../../mocks/products';

const Home = () => {
  const nav = useNavigation();

  const sections = [
    {
      title: 'Best Sellers',
      data: PRODUCTS.bestSellers,
    },
    {
      title: 'Stress Relief',
      data: PRODUCTS.stressRelief,
    },
    {
      title: 'Skin Routine',
      data: PRODUCTS.skinRoutine,
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {sections.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>

          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={section.data}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.sectionContainer}
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => nav.navigate('ProductDetails', { product: item })}
              >
                <ProductCard product={item} />
              </TouchableOpacity>
            )}
          />
        </View>
      ))}
    </ScrollView>
  );
};

export default Home;