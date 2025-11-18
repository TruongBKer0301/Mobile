import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/setting-payment-styles';

interface PaymentMethod {
  id: string;
  name: string;
  status?: string;
  icon: any;
  iconType: 'image' | 'ionicon';
  iconColor?: string;
}

const paymentMethods: PaymentMethod[] = [
  {
    id: 'momo',
    name: 'Momo',
    status: 'Connected',
    icon: 'logo-bitcoin', 
    iconType: 'ionicon',
    iconColor: '#4A148C',
  },
  {
    id: 'bank',
    name: 'Internet Banking',
    icon: 'wallet',
    iconType: 'ionicon',
    iconColor: '#2196F3',
  },
];

export default function SettingPaymentPage() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handlePaymentPress = (paymentId: string) => {
    console.log('Selected payment:', paymentId);
    // Navigate to payment detail or connection page
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Settings</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Section Title */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Instant Payment</Text>

          {/* Payment Methods List */}
          <View style={styles.paymentList}>
            {paymentMethods.map((method) => (
              <TouchableOpacity
                key={method.id}
                style={styles.paymentCard}
                onPress={() => handlePaymentPress(method.id)}
              >
                <View style={styles.paymentContent}>
                  {/* Icon */}
                  <View style={[
                    styles.paymentIconContainer,
                    { backgroundColor: method.iconColor ? `${method.iconColor}20` : '#f0f0f0' }
                  ]}>
                    {method.iconType === 'ionicon' ? (
                      <Ionicons 
                        name={method.icon as any} 
                        size={28} 
                        color={method.iconColor || '#666'} 
                      />
                    ) : (
                      <Image source={method.icon} style={styles.paymentImage} />
                    )}
                  </View>

                  {/* Name and Status */}
                  <View style={styles.paymentInfo}>
                    <Text style={styles.paymentName}>{method.name}</Text>
                    {method.status && (
                      <Text style={styles.paymentStatus}>{method.status}</Text>
                    )}
                  </View>
                </View>

                {/* Arrow */}
                <Ionicons name="chevron-forward" size={20} color="#999" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
