import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/setting-location-styles';

interface Address {
  id: number;
  name: string;
  isPrimary: boolean;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  iconType: 'home' | 'business';
}

export default function SettingLocationPage() {
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      name: 'Nguyễn Văn A',
      isPrimary: true,
      street: 'Đ. Phạm Văn Đồng, Phường Linh Đông',
      city: 'Thành phố Hồ Chí Minh',
      province: 'Quận Thủ Đức',
      postalCode: '700000',
      iconType: 'home',
    },
    {
      id: 2,
      name: 'Trần Thị B',
      isPrimary: false,
      street: 'Đ. Phạm Văn Đồng, Phường Linh Đông',
      city: 'Thành phố Hồ Chí Minh',
      province: 'Quận Thủ Đức',
      postalCode: '700000',
      iconType: 'business',
    },
  ]);

  const togglePrimaryAddress = (id: number) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isPrimary: addr.id === id
    })));
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shipment Location</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Address List */}
        <View style={styles.addressList}>
          {addresses.map((address) => (
            <View key={address.id} style={[
              styles.addressCard,
              address.isPrimary && styles.addressCardPrimary
            ]}>
              <View style={styles.addressHeader}>
                <View style={styles.nameContainer}>
                  <TouchableOpacity 
                    style={styles.checkboxContainer}
                    onPress={() => togglePrimaryAddress(address.id)}
                  >
                    <Ionicons 
                      name={address.isPrimary ? "checkmark-circle" : "ellipse-outline"} 
                      size={24} 
                      color={address.isPrimary ? "#4A7C59" : "#ccc"} 
                    />
                  </TouchableOpacity>
                  <Text style={styles.addressName}>{address.name}</Text>
                </View>
                {address.isPrimary && (
                  <Text style={styles.primaryBadge}>CURRENTLY</Text>
                )}
              </View>

              <View style={styles.addressBodyContainer}>
                <View style={styles.addressBody}>
                  <Text style={styles.addressText}>{address.street}</Text>
                  <Text style={styles.addressText}>
                    {address.city}, {address.province}, {address.postalCode}
                  </Text>
                </View>

                <TouchableOpacity style={styles.homeIconButton}>
                  <Ionicons 
                    name={address.iconType === 'home' ? 'home' : 'business'} 
                    size={60} 
                    color="#4A7C59" 
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Add Address Button */}
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>Add Location</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
