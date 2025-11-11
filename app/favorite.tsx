import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function FavoriteProducts() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: '#F9FBE7' }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 15 }}>
        <Ionicons name="arrow-back" size={22} color="black" />
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginLeft: 10 }}>Favorite Products</Text>
      </View>

      {/* Profile */}
      <View style={{ alignItems: 'center', marginBottom: 10 }}>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <Image
            source={{ uri: 'https://via.placeholder.com/80.png?text=Avatar' }}
            style={{ width: 80, height: 80, borderRadius: 40 }}
          />
        </TouchableOpacity>
        <Text style={{ fontWeight: '600', marginTop: 5 }}>@faridwisnu22</Text>
      </View>

      {/* Search */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'white',
          marginHorizontal: 15,
          borderRadius: 8,
          paddingHorizontal: 10,
          paddingVertical: 6,
        }}
      >
        <Ionicons name="search-outline" size={18} color="#555" />
        <TextInput placeholder="Search Category" style={{ marginLeft: 8, flex: 1 }} />
        <Ionicons name="filter-outline" size={20} color="#555" />
      </View>

      {/* Product List */}
      <ScrollView contentContainerStyle={{ padding: 15 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {[1, 2, 3].map((item, index) => (
            <View
              key={index}
              style={{
                backgroundColor: 'white',
                width: '47%',
                borderRadius: 10,
                marginBottom: 15,
                padding: 10,
                shadowColor: '#000',
                shadowOpacity: 0.1,
                shadowRadius: 3,
              }}
            >
              <Image
                source={{ uri: `https://via.placeholder.com/300x200.png?text=Product+${index + 1}` }}
                style={{ width: '100%', height: 100, borderRadius: 8 }}
                resizeMode="cover"
              />
              <Text style={{ fontWeight: '600', marginTop: 8 }}>Sample Product {index + 1}</Text>
              <Text style={{ color: '#777', marginVertical: 4 }}>Rp. 45.000</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="star" color="#FFD700" />
                  <Text style={{ marginLeft: 4 }}>4.{index + 3}</Text>
                </View>
                <Ionicons name="heart" color="red" />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          backgroundColor: '#DCE775',
          height: 60,
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
        }}
      >
        <TouchableOpacity>
          <Ionicons name="home-outline" size={25} color="black" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="heart" size={25} color="black" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="refresh-outline" size={25} color="black" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/profile')}>
          <Ionicons name="person-outline" size={25} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
