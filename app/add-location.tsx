import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/add-location-styles';

type IconType = 'home' | 'business';

interface IconOption {
  type: IconType;
  icon: string;
  label: string;
}

const iconOptions: IconOption[] = [
  { type: 'home', icon: 'home', label: 'Home' },
  { type: 'business', icon: 'business', label: 'Company' },
];

export default function AddLocationPage() {
  const [selectedIcon, setSelectedIcon] = useState<IconType>('home');
  const [isIconDropdownOpen, setIsIconDropdownOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    province: '',
    city: '',
    district: '',
    postalCode: '',
    street: '',
    details: '',
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Location</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Content */}
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.formContainer}>
          {/* Postal Name */}
          <View style={styles.inputContainer}>
            <View style={styles.iconContainer}>
              <Ionicons name="person-circle" size={24} color="#4A7C59" />
            </View>
            <TextInput
              style={styles.input}
              placeholder="Postal Name"
              placeholderTextColor="#999"
              value={formData.name}
              onChangeText={(text) => setFormData({...formData, name: text})}
            />
          </View>

          {/* Icon Type Selector */}
          <View style={styles.dropdownWrapper}>
            <TouchableOpacity 
              style={styles.dropdownContainer}
              onPress={() => setIsIconDropdownOpen(!isIconDropdownOpen)}
            >
              <View style={styles.dropdownButton}>
                <View style={styles.selectedIconContainer}>
                  <Ionicons 
                    name={iconOptions.find(opt => opt.type === selectedIcon)?.icon as any} 
                    size={24} 
                    color="#4A7C59" 
                  />
                  <Text style={styles.selectedIconText}>
                    {iconOptions.find(opt => opt.type === selectedIcon)?.label}
                  </Text>
                </View>
                <Ionicons 
                  name={isIconDropdownOpen ? "chevron-up" : "chevron-down"} 
                  size={20} 
                  color="#666" 
                />
              </View>
            </TouchableOpacity>

            {isIconDropdownOpen && (
              <View style={styles.dropdownMenu}>
                {iconOptions.map((option) => (
                  <TouchableOpacity
                    key={option.type}
                    style={[
                      styles.dropdownItem,
                      selectedIcon === option.type && styles.dropdownItemActive
                    ]}
                    onPress={() => {
                      setSelectedIcon(option.type);
                      setIsIconDropdownOpen(false);
                    }}
                  >
                    <Ionicons name={option.icon as any} size={24} color="#4A7C59" />
                    <View style={styles.dropdownDivider} />
                    <Text style={[
                      styles.dropdownItemText,
                      selectedIcon === option.type && styles.dropdownItemTextActive
                    ]}>
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Province */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputFull}
              placeholder="Province"
              placeholderTextColor="#999"
              value={formData.province}
              onChangeText={(text) => setFormData({...formData, province: text})}
            />
          </View>

          {/* City */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputFull}
              placeholder="City"
              placeholderTextColor="#999"
              value={formData.city}
              onChangeText={(text) => setFormData({...formData, city: text})}
            />
          </View>

          {/* District */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputFull}
              placeholder="District"
              placeholderTextColor="#999"
              value={formData.district}
              onChangeText={(text) => setFormData({...formData, district: text})}
            />
          </View>

          {/* Postal Code */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputFull}
              placeholder="Postal Code"
              placeholderTextColor="#999"
              keyboardType="numeric"
              value={formData.postalCode}
              onChangeText={(text) => setFormData({...formData, postalCode: text})}
            />
          </View>

          {/* Street Name */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputFull}
              placeholder="Street Name, Building, House No."
              placeholderTextColor="#999"
              value={formData.street}
              onChangeText={(text) => setFormData({...formData, street: text})}
            />
          </View>

          {/* Other Details
          <View style={styles.inputContainer}>
            <TextInput
              style={[styles.inputFull, styles.textArea]}
              placeholder="Other Details"
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              value={formData.details}
              onChangeText={(text) => setFormData({...formData, details: text})}
            />
          </View> */}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.submitButton}>
          <Text style={styles.submitButtonText}>CONFIRM</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
