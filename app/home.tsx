import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Banner from '../components/banner';
import BottomNavigator from '../components/bottom-navigator';
import Category from '../components/category';
import ProductList from '../components/product-list';
import SearchHeader from '../components/search-header';
import { styles } from '../styles/home-styles';

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContent}>
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.row}>
            <Banner />
                </View>

                <View style={styles.row}>
                    <SearchHeader />
                </View>

                <View style={styles.row}>
                    <ProductList />
                </View>
                
                <View style={styles.row}>
                    <Category />
                </View>
                
                <View style={styles.bottomPadding} />

                <View style={styles.navigatorContainer}>
                    <BottomNavigator activeTab="home" />
                </View>
        </ScrollView>
        
      </View>
    </SafeAreaView>
  );
}
