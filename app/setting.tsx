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
import BottomNavigator from '../components/bottom-navigator';
import { styles } from '../styles/setting-styles';

export default function SettingPage() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContent}>
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Settings</Text>
            <View style={styles.placeholder} />
          </View>

          {/* Profile Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Profile</Text>
            
            <TouchableOpacity style={styles.profileCard} onPress={() => router.push('/profile')}>
              <Image
                source={require('../assets/images/avatar.jpg')}
                style={styles.avatar}
              />
              <View style={styles.profileInfo}>
                <Text style={styles.username}>@feridwianul2</Text>
                <Text style={styles.editProfileText}>Edit Profile</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/setting-location')}>
              <Text style={styles.menuItemText}>Shipping Address</Text>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/setting-payment')}>
              <Text style={styles.menuItemText}>Payment Settings</Text>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/favorite')}>
              <Text style={styles.menuItemText}>Favorite Products</Text>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          </View>

          {/* Security Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Security</Text>
            
            <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/forgot-password')}>
              <Text style={styles.menuItemText}>Password</Text>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          </View>

          {/* Others Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Others</Text>
            
            <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/noti_setting')}>
              <Text style={styles.menuItemText}>Notifications</Text>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/help')}>
              <Text style={styles.menuItemText}>Help Center</Text>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/booking')}>
              <Text style={styles.menuItemText}>Booking</Text>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={() => router.push('/login')}>
            <Text style={styles.logoutButtonText}>LOG OUT</Text>
          </TouchableOpacity>

          <View style={styles.bottomPadding} />
        </ScrollView>

        {/* Bottom Navigator */}
        <View style={styles.navigatorContainer}>
          <BottomNavigator activeTab="profile" />
        </View>
      </View>
    </SafeAreaView>
  );
}
