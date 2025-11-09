import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { styles } from '../styles/product-list-styles';
import ProductCard from './product-card';

export default function ProductList() {
  // Dữ liệu mẫu cho sản phẩm
  const products = [
    {
      id: 1,
      name: 'RCA BATT GTZ-7S',
      price: '212000 VNĐ',
      image: require('../assets/images/product1.jpg'),
    },
    {
      id: 2,
      name: 'Aspira Premio R14',
      price: '116000 VNĐ',
      image: require('../assets/images/product2.jpg'),
    },
    {
      id: 3,
      name: 'X-TEN DOUBLE ESTER',
      price: '83000 VNĐ',
      image: require('../assets/images/product3.jpg'),
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Top Products</Text>
      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </ScrollView>
    </View>
  );
}
