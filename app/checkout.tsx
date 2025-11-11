import { FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
    Alert,
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function Checkout({ navigation, route }) {
  // if using expo-router, route?.params?.cart may be a JSON string
  let cart = route?.params?.cart ?? [];
  if (typeof cart === 'string') {
    try { cart = JSON.parse(cart); } catch { cart = []; }
  }

  const router = useRouter();
  const [address] = useState({
    label: 'Home',
    line1: 'Pondok Benda Indah, Pamulang',
    line2: 'Jl. Kecapi I Blok C2 No. 2, Banten, Tangerang Selatan, 15201',
  });
  const [shippingMethod, setShippingMethod] = useState({ code: 'JNT', label: 'JNT Express', price: 10000 });
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const subtotal = useMemo(() => cart.reduce((s, p) => s + (Number(p.price) || 0) * (Number(p.qty) || 0), 0), [cart]);
  const shipping = shippingMethod.price;
  const total = subtotal + shipping;

  const placeOrder = () => {
    Alert.alert('Order placed', `Total payment: Rp. ${formatCurrency(total)}`);
    navigation?.navigate?.('Home');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f2f2f2' }}>
      <View style={{ flex: 1 }}>
        <ScrollView style={stylesC.screen} contentContainerStyle={[stylesC.container, { paddingBottom: 140 }]}>
          <View style={stylesC.headerRow}>
            <TouchableOpacity
              onPress={() => {
                if (navigation?.goBack) return navigation.goBack();
                if (navigation?.navigate) return navigation.navigate('Cart');
                if (router?.push) return router.push('/cart');
              }}
              style={{ padding: 6 }}
            >
              <FontAwesome5 name="arrow-left" size={18} color="#333" />
            </TouchableOpacity>
            <Text style={{ fontWeight: '700', marginLeft: 8 }}>Checkout</Text>
          </View>

          <View style={stylesC.cardSmall}>
            <Text style={stylesC.sectionTitle}>Product</Text>
            {cart[0] ? (
              <View style={stylesC.checkoutProductRow}>
                <Image source={cart[0].image} style={stylesC.thumbSmall} />
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Text style={stylesC.itemName}>{cart[0].name}</Text>
                  <Text style={stylesC.itemPrice}>x{cart[0].qty} • Rp. {formatCurrency(cart[0].price)}</Text>
                </View>
                <Text style={stylesC.itemTotal}>Rp. {formatCurrency((Number(cart[0].price) || 0) * (Number(cart[0].qty) || 0))}</Text>
              </View>
            ) : (
              <Text style={{ color: '#777' }}>No products</Text>
            )}
          </View>

          <View style={stylesC.cardSmall}>
            <Text style={stylesC.sectionTitle}>Shipping Address</Text>
            <Text style={{ marginTop: 6 }}>{address.line1}</Text>
            <Text style={{ color: '#666', marginTop: 4 }}>{address.line2}</Text>
            <TouchableOpacity style={stylesC.linkSmall}><Text style={{ color: '#6aa84f' }}>Change</Text></TouchableOpacity>
          </View>

          <View style={stylesC.cardSmall}>
            <Text style={stylesC.sectionTitle}>Shipping Method</Text>
            <TouchableOpacity
              style={stylesC.optionRow}
              onPress={() => setShippingMethod({ code: 'JNT', label: 'JNT Express', price: 10000 })}
            >
              <Text>{shippingMethod.label}</Text>
              <Text>Rp. {formatCurrency(shippingMethod.price)}</Text>
            </TouchableOpacity>
          </View>

          <View style={stylesC.cardSmall}>
            <Text style={stylesC.sectionTitle}>Payment Method</Text>
            <TouchableOpacity style={stylesC.optionRow} onPress={() => setPaymentMethod('COD')}>
              <Text>COD (Cash On Delivery)</Text>
              <Text>{paymentMethod === 'COD' ? 'Selected' : ''}</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 24 }} />
        </ScrollView>

        <View style={stylesC.footer}>
          <View style={{ flex: 1 }}>
            <Text style={stylesC.sectionTitle}>Price Details</Text>
            <View style={stylesC.priceRow}><Text>Order subtotal</Text><Text>Rp. {formatCurrency(subtotal)}</Text></View>
            <View style={stylesC.priceRow}><Text>Shipping</Text><Text>Rp. {formatCurrency(shipping)}</Text></View>
            <View style={stylesC.totalRow}><Text style={{ fontWeight: '700' }}>Total Payment</Text><Text style={{ fontWeight: '700' }}>Rp. {formatCurrency(total)}</Text></View>
          </View>

          <TouchableOpacity style={stylesC.placeBtn} onPress={placeOrder} activeOpacity={0.85}>
            <FontAwesome5 name="shopping-cart" size={16} color="#fff" style={{ marginRight: 8 }} />
            <Text style={stylesC.placeText}>Place Order</Text>
          </TouchableOpacity>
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

const stylesC = StyleSheet.create({
  screen: { backgroundColor: '#f2f2f2' },
  container: { padding: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },

  cardSmall: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 10 },
  sectionTitle: { fontWeight: '700', marginBottom: 6 },
  checkoutProductRow: { flexDirection: 'row', alignItems: 'center' },
  thumbSmall: { width: 56, height: 56, borderRadius: 6 },
  itemName: { fontWeight: '700' },
  itemPrice: { color: '#666', marginTop: 6 },
  itemTotal: { fontWeight: '700' },
  linkSmall: { marginTop: 6 },
  optionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },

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

  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 8 },
  placeBtn: { marginLeft: 12, backgroundColor: '#82b440', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, alignItems: 'center', flexDirection: 'row' },
  placeText: { color: '#fff', fontWeight: '700' },
});