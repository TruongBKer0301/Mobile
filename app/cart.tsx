import { FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
    Image,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavigator from '../components/bottom-navigator';

export default function Cart({ navigation }) {
  const router = useRouter();
  const [cart, setCart] = useState([
    { id: 'p1', name: 'Philips Lamp Beads M2A LED', price: 90000, qty: 3, image: { uri: 'https://via.placeholder.com/150?text=Product+1' } },
    { id: 'p2', name: 'X-TEN 10W30 MATIC 0.8L', price: 45000, qty: 2, image: { uri: 'https://via.placeholder.com/150?text=Product+2' } },
    { id: 'p3', name: 'RCA BATT GTZ-5S 12V/4AH', price: 206000, qty: 1, image: { uri: 'https://via.placeholder.com/150?text=Product+3' } },
  ]);

  const subtotal = useMemo(() => cart.reduce((s, p) => s + (Number(p.price) || 0) * (Number(p.qty) || 0), 0), [cart]);

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(p => p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p));
  };

  const removeItem = id => setCart(prev => prev.filter(p => p.id !== id));

  const goToCheckout = () => {
    // prefer react-navigation if available
    if (navigation?.navigate) {
      return navigation.navigate('Checkout', { cart });
    }
    // else try expo-router: serialize cart to JSON (router will encode params)
    try {
      router.push({ pathname: '/checkout', params: { cart: JSON.stringify(cart) } });
    } catch {
      // fallback: open checkout route without params
      router.push('/checkout');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f2f2f2' }} edges={['top']}>
      <View style={{ flex: 1 }}>
        <ScrollView style={styles.screen} contentContainerStyle={[styles.container, { paddingBottom: 180 }]}>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => router.back()} style={{ padding: 6 }}>
              <FontAwesome5 name="arrow-left" size={18} color="#333" />
            </TouchableOpacity>
            <Text style={{ fontWeight: '700', marginLeft: 6 }}>Cart</Text>
          </View>

          {cart.map(item => (
            <View key={item.id} style={styles.itemRow}>
              <Image source={item.image} style={styles.thumb} />
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>Rp. {formatCurrency(item.price)}</Text>
                <View style={styles.qtyRow}>
                  <TouchableOpacity onPress={() => updateQty(item.id, -1)} style={styles.qtyBtn}><Text>-</Text></TouchableOpacity>
                  <Text style={styles.qtyText}>{String(item.qty).padStart(2, '0')}</Text>
                  <TouchableOpacity onPress={() => updateQty(item.id, +1)} style={styles.qtyBtn}><Text>+</Text></TouchableOpacity>
                  <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.removeBtn}><Text style={{ color: '#999' }}>x</Text></TouchableOpacity>
                </View>
              </View>
            </View>
          ))}

          <View style={{ height: 24 }} />
        </ScrollView>

        <View style={styles.footer}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#666', fontSize: 12 }}>Subtotal</Text>
            <Text style={{ fontWeight: '700', marginTop: 4 }}>Rp. {formatCurrency(subtotal)}</Text>
          </View>

          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={goToCheckout}
            activeOpacity={0.85}
          >
            <FontAwesome5 name="shopping-cart" size={16} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Navigator */}
        <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <BottomNavigator activeTab="cart" />
        </View>
      </View>
    </SafeAreaView>
  );
}

function formatCurrency(n) {
  if (n == null) return '0';
  const num = Number(n);
  if (isNaN(num)) return '0';
  return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#f2f2f2' },
  container: { padding: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  itemRow: { backgroundColor: '#fff', padding: 12, borderRadius: 10, flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  thumb: { width: 64, height: 64, borderRadius: 8 },
  itemName: { fontWeight: '700' },
  itemPrice: { color: '#666', marginTop: 6 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyBtn: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#e6e6e6' },
  qtyText: { marginHorizontal: 8, minWidth: 32, textAlign: 'center' },
  removeBtn: { marginLeft: 12 },
  footer: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: Platform.OS === 'ios' ? 16 : 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    elevation: 6,
  },
  checkoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#82b440',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  checkoutText: { color: '#fff', fontWeight: '700' },
});