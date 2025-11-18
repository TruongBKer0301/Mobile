import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/category-styles';

const { width } = Dimensions.get('window');
const iconSize = width > 768 ? 36 : 30;

interface CategoryItemProps {
  icon: string;
  label: string;
  iconType?: 'ionicons' | 'material';
}

function CategoryItem({ icon, label, iconType = 'ionicons' }: CategoryItemProps) {
  return (
    <TouchableOpacity style={styles.categoryItem}>
      <View style={styles.iconContainer}>
        {iconType === 'ionicons' ? (
          <Ionicons name={icon as any} size={iconSize} color="#333" />
        ) : (
          <MaterialCommunityIcons name={icon as any} size={iconSize} color="#333" />
        )}
      </View>
      <Text style={styles.categoryLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function Category() {
  const categories = [
    { icon: 'water', label: 'Oil', iconType: 'ionicons' as const },
    { icon: 'ellipse', label: 'Tire', iconType: 'ionicons' as const },
    { icon: 'battery-charging', label: 'Battery', iconType: 'ionicons' as const },
    { icon: 'settings', label: 'Spare Parts', iconType: 'ionicons' as const },
    { icon: 'bulb', label: 'Lamp', iconType: 'ionicons' as const },
    { icon: 'hardware-chip', label: 'Hardware', iconType: 'ionicons' as const },
    { icon: 'build', label: 'Tools', iconType: 'ionicons' as const },
    { icon: 'bicycle', label: 'Accessories', iconType: 'ionicons' as const },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Categories</Text>
      
      <View style={styles.grid}>
        <View style={styles.row}>
          {categories.slice(0, 4).map((category, index) => (
            <CategoryItem
              key={index}
              icon={category.icon}
              label={category.label}
              iconType={category.iconType}
            />
          ))}
        </View>
        
        <View style={styles.row}>
          {categories.slice(4, 8).map((category, index) => (
            <CategoryItem
              key={index}
              icon={category.icon}
              label={category.label}
              iconType={category.iconType}
            />
          ))}
        </View>
      </View>
    </View>
  );
}
