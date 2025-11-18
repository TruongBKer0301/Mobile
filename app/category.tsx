import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Dimensions,
    FlatList,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../components/product-card';
import { styles } from '../styles/category-page-styles';

const { width } = Dimensions.get('window');
const isTablet = width > 768;
// const numColumns = isTablet ? 3 : 2;
const iconSize = isTablet ? 28 : 24;

export default function CategoryPage() {
  const [selectedCategory, setSelectedCategory] = useState('Oil');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = ['Oil - 1', 'Oil - 2', 'Oil - 3'];

  // Dữ liệu mẫu sản phẩm
  const products = [
    {
      id: 1,
      name: 'X-TEN 20W50 0.8l',
      price: 'VND. 38.000',
      rating: 5.0,
      sold: 2048,
      image: require('../assets/images/product1.jpg'),
    },
    {
      id: 2,
      name: 'Shell HX5 15W30',
      price: 'VND. 45.000',
      rating: 4.6,
      sold: 98,
      image: require('../assets/images/product2.jpg'),
    },
    {
      id: 3,
      name: 'X-TEN 10W30 0.8L',
      price: 'VND. 45.000',
      rating: 4.2,
      sold: 56,
      image: require('../assets/images/product1.jpg'),
    },
    {
      id: 4,
      name: 'X-TEN 10W40 0.8L',
      price: 'VND. 45.000',
      rating: 4.6,
      sold: 58,
      image: require('../assets/images/product2.jpg'),
    },
    {
      id: 5,
      name: 'X-TEN 10W40 SUPER',
      price: 'VND. 60.000',
      rating: 4.6,
      sold: 56,
      image: require('../assets/images/product1.jpg'),
    },
    {
      id: 6,
      name: 'X-TEN DOUBLE ESTER',
      price: 'VND. 83.000',
      rating: 4.6,
      sold: 56,
      image: require('../assets/images/product3.jpg'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backButton}>
            <Ionicons name="arrow-back" size={iconSize} color="#333" />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>Category</Text>
          
          <TouchableOpacity style={styles.cartButton}>
            <Ionicons name="cart" size={iconSize} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={isTablet ? 22 : 20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Products"
            placeholderTextColor="#999"
          />
        </View>

        {/* Category Dropdown */}
        <TouchableOpacity 
          style={styles.dropdownContainer}
          onPress={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <Text style={styles.dropdownLabel}>Product Type</Text>
          <View style={styles.dropdownButton}>
            <Text style={styles.dropdownText}>{selectedCategory}</Text>
            <Ionicons 
              name={isDropdownOpen ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#333" 
            />
          </View>
        </TouchableOpacity>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <View style={styles.dropdownMenu}>
            <ScrollView style={styles.dropdownScroll}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.dropdownItem,
                    selectedCategory === category && styles.dropdownItemActive
                  ]}
                  onPress={() => {
                    setSelectedCategory(category);
                    setIsDropdownOpen(false);
                  }}
                >
                  <Text style={[
                    styles.dropdownItemText,
                    selectedCategory === category && styles.dropdownItemTextActive
                  ]}>
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
      </View>

      {/* Products Grid */}
      <FlatList
        data={products}
        numColumns={2}
        key={2}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.productsGrid}
        columnWrapperStyle={styles.productRow}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.productCardWrapper}>
            <ProductCard
              name={item.name}
              price={item.price}
              image={item.image}
              rating={item.rating}
              sold={item.sold}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
