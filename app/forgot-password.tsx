import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ForgotPassword() {
  const router = useRouter();
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const onSendReset = async () => {
    if (!emailOrPhone.trim()) {
      return Alert.alert('Thiếu thông tin', 'Vui lòng nhập email hoặc số điện thoại.');
    }
    setLoading(true);
    try {
      // TODO: gọi API gửi mã đặt lại mật khẩu
      await new Promise((r) => setTimeout(r, 800));
      Alert.alert('Hoàn tất', 'Hướng dẫn đặt lại mật khẩu đã được gửi. Vui lòng kiểm tra email/SMS.');
      router.push('/login');
    } catch (err: any) {
      Alert.alert('Lỗi', err?.message || 'Không thể gửi yêu cầu. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <ImageBackground source={require('../assets/images/background.png')} style={styles.bg} imageStyle={{ resizeMode: 'cover', opacity: 0.9 }}>
        <SafeAreaView style={styles.safe}>
          <View style={styles.card}>
            <Text style={styles.title}>Quên mật khẩu</Text>
            <Text style={styles.sub}>Nhập email hoặc số điện thoại để nhận hướng dẫn đặt lại mật khẩu.</Text>

            <View style={styles.inputRow}>
              <MaterialIcons name="alternate-email" size={18} style={styles.icon} />
              <TextInput
                placeholder="Email hoặc Số điện thoại"
                placeholderTextColor="#9aa0a6"
                style={styles.input}
                value={emailOrPhone}
                onChangeText={setEmailOrPhone}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85} onPress={onSendReset} disabled={loading}>
              <Text style={styles.primaryButtonText}>{loading ? 'Đang gửi...' : 'Gửi xác nhận'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.backLink} onPress={() => router.push('/login')}>
              <Text style={styles.backLinkText}>Quay lại đăng nhập</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, width: '100%', height: '100%' },
  safe: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  card: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 12,
    padding: 18,
  },
  title: { fontSize: 20, fontWeight: '800', textAlign: 'center', color: '#0b2b14', marginBottom: 6 },
  sub: { fontSize: 13, color: '#5b6a5c', textAlign: 'center', marginBottom: 12 },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginTop: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e6e6e6',
    paddingHorizontal: 8,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
  },
  icon: { color: '#7b8a7d', marginRight: 8 },
  input: { flex: 1, fontSize: 14, color: '#222', paddingVertical: 0 },

  primaryButton: {
    marginTop: 14,
    backgroundColor: '#2466caff',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#fff', fontWeight: '700' },

  backLink: { marginTop: 12, alignItems: 'center' },
  backLinkText: { color: '#7ec02e', fontWeight: '600' },
});