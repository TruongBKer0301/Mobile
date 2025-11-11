import { FontAwesome5 } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

// Example ProductDetail component for React Native
// Lưu ý: đặt ảnh sản phẩm vào thư mục ./assets và đổi đường dẫn require nếu cần

export default function ProductDetail({ product: propProduct }) {
  // Nếu không truyền prop, dùng sample product để demo
  const [product] = useState(
    propProduct || {
      id: 1,
      name: 'Shell Helix HX5 15W30 1L - Oli',
      store: 'Shell Helix Original',
      price: 'Rp 45.000',
      rating: 4.5,
      comments: 2048,
      stock: 5000,
      sold: 2048,
      description:
        'Shell Helix HX5 15W-30 1 Liter. Pelumas kendaraan bermotor original dành cho ô tô và xe máy.',
      image: require('../assets/images/oil.png'), // -> đổi đường dẫn nếu bạn lưu ảnh ở chỗ khác
    }
  );

  const [liked, setLiked] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f2f2f2' }}>
      <View style={{ flex: 1 }}>
        <ScrollView style={styles.container} contentContainerStyle={[styles.content, { paddingBottom: 96 }]}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton}>
              <FontAwesome5 name="arrow-left" size={18} color="#333" />
            </TouchableOpacity>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.iconBtn}>
                <FontAwesome5 name="search" size={16} color="#333" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <FontAwesome5 name="shopping-cart" size={16} color="#333" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconBtn}
                onPress={() => setLiked((s) => !s)}
              >
                <FontAwesome5 name="heart" size={16} color={liked ? '#e74c3c' : '#333'} solid={liked} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.imageWrapper}>
            <TouchableOpacity style={styles.arrowLeft}>
              <FontAwesome5 name="chevron-left" size={20} color="#444" />
            </TouchableOpacity>

            <Image source={product.image} style={styles.productImage} />

            <TouchableOpacity style={styles.arrowRight}>
              <FontAwesome5 name="chevron-right" size={20} color="#444" />
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Text style={styles.price}>{product.price}</Text>

            <View style={styles.titleRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{product.name}</Text>
                <Text style={styles.store}>{product.store}</Text>
              </View>
              <TouchableOpacity onPress={() => setLiked((s) => !s)}>
                <FontAwesome5 name="heart" size={18} color={liked ? '#e74c3c' : '#999'} solid={liked} />
              </TouchableOpacity>
            </View>

            <View style={styles.infoBox}>
              <View style={styles.infoRow}>
                <View>
                  <Text style={styles.infoTitle}>Stok</Text>
                  <Text style={styles.infoValue}>{product.stock}+</Text>
                </View>
                <View>
                  <Text style={styles.infoTitle}>Terjual</Text>
                  <Text style={styles.infoValue}>{product.sold}</Text>
                </View>
              </View>

              <View style={styles.descBlock}>
                <Text style={styles.descTitle}>Deskripsi Barang</Text>
                <Text style={styles.descText}>{product.description}</Text>
              </View>
            </View>

            {/* actionRow moved to footer */}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity style={styles.footerIconBtn}>
            <FontAwesome5 name="comment-alt" size={18} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerIconBtn}>
            <FontAwesome5 name="shopping-cart" size={18} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerBuyBtn}>
            <Text style={styles.buyText}>Beli Sekarang</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#f2f2f2' },
  content: { padding: 10 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    elevation: 1,
  },
  backText: { fontSize: 16 },
  headerActions: { flexDirection: 'row', gap: 6 },
  iconBtn: {
    marginLeft: 6,
    backgroundColor: '#fff',
    padding: 6,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageWrapper: {
    width: '100%',
    height: width * 0.6,
    backgroundColor: '#fff',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    position: 'relative',
  },
  productImage: {
    width: '70%',
    height: '65%',
    resizeMode: 'contain',
  },
  arrowLeft: {
    position: 'absolute',
    left: 8,
  },
  arrowRight: {
    position: 'absolute',
    right: 8,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    elevation: 2,
  },
  price: { color: '#6aa84f', fontWeight: '700', marginBottom: 6, fontSize: 14 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 15, fontWeight: '700' },
  store: { color: '#666', marginTop: 4, fontSize: 12 },
  heart: { fontSize: 20, marginLeft: 8 },

  infoBox: {
    backgroundColor: '#f7faf7',
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
  },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between' },
  infoTitle: { color: '#444', fontWeight: '600', fontSize: 12 },
  infoValue: { color: '#333', marginTop: 4, fontSize: 13 },

  descBlock: { marginTop: 8, height: 225 },
  descTitle: { fontWeight: '700', marginBottom: 6, fontSize: 13 },
  descText: { color: '#333', lineHeight: 18, fontSize: 13 },

  footer: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: Platform.OS === 'ios' ? 16 : 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 14,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    elevation: 4,
  },
  footerIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  footerBuyBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#82b440',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
