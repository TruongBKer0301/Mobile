import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/product-card-styles';

interface ProductCardProps {
  name: string;
  price: string;
  image: any;
  rating?: number;
  sold?: number;
}

export default function ProductCard({ name, price, image, rating, sold }: ProductCardProps) {
  const router = useRouter();

  return (
    <TouchableOpacity style={styles.container} onPress={() => router.push('/product_detail')}>
      <View style={styles.imageContainer}>
        <Image source={image} style={styles.image} resizeMode="contain" />
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>{name}</Text>
        <Text style={styles.price}>{price}</Text>
        
        {(rating !== undefined || sold !== undefined) && (
          <View style={styles.ratingContainer}>
            {rating !== undefined && (
              <View style={styles.ratingBox}>
                <Ionicons name="star" size={14} color="#FFB800" />
                <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
              </View>
            )}
            {sold !== undefined && (
              <Text style={styles.soldText}>Terjual {sold}</Text>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
