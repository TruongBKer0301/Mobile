import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/bottom-navigator-styles';

interface BottomNavigatorProps {
  activeTab?: 'home' | 'favorite' | 'refresh' | 'profile';
}

export default function BottomNavigator({ activeTab = 'home' }: BottomNavigatorProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.navButton}>
        <View style={[styles.iconContainer, activeTab === 'home' && styles.activeIcon]}>
          <Ionicons 
            name={activeTab === 'home' ? 'home' : 'home-outline'} 
            size={28} 
            color={activeTab === 'home' ? '#fff' : '#666'} 
          />
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.navButton}>
        <View style={[styles.iconContainer, activeTab === 'favorite' && styles.activeIcon]}>
          <Ionicons 
            name={activeTab === 'favorite' ? 'heart' : 'heart-outline'} 
            size={28} 
            color={activeTab === 'favorite' ? '#fff' : '#666'} 
          />
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.navButton}>
        <View style={[styles.iconContainer, activeTab === 'refresh' && styles.activeIcon]}>
          <Ionicons 
            name="refresh" 
            size={28} 
            color={activeTab === 'refresh' ? '#fff' : '#666'} 
          />
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.navButton}>
        <View style={[styles.iconContainer, activeTab === 'profile' && styles.activeIcon]}>
          <Ionicons 
            name={activeTab === 'profile' ? 'person' : 'person-outline'} 
            size={28} 
            color={activeTab === 'profile' ? '#fff' : '#666'} 
          />
        </View>
      </TouchableOpacity>
    </View>
  );
}
