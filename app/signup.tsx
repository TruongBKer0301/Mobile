// app/signup.tsx
import { FontAwesome, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function SignUpScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [telephone, setTelephone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!email.trim() || !name.trim() || !telephone.trim() || !password.trim() || !confirmPwd.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng điền đầy đủ các trường.');
      return false;
    }
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Email không hợp lệ', 'Vui lòng nhập email hợp lệ.');
      return false;
    }
    if (password.length < 6) {
      Alert.alert('Mật khẩu yếu', 'Mật khẩu cần ít nhất 6 ký tự.');
      return false;
    }
    if (password !== confirmPwd) {
      Alert.alert('Xác nhận mật khẩu', 'Mật khẩu và xác nhận không khớp.');
      return false;
    }
    return true;
  };

  const onSignUp = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      const fakeToken = 'fake-token-' + Date.now();
      Alert.alert('Đăng ký thành công', 'Bạn đã đăng ký thành công. Đang chuyển sang màn hình chính...');
      router.replace({ pathname: '/', params: { name, telephone, token: fakeToken } });
    } catch (err: any) {
      Alert.alert('Lỗi', err.message || 'Đăng ký thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <ImageBackground
        source={require('../assets/images/background.png')}
        style={styles.bg}
        imageStyle={{ resizeMode: 'cover', opacity: 0.9 }}
      >
        <SafeAreaView style={styles.safe}>
          <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}>
            <View style={styles.logoWrap}>
              <Image source={require('../assets/images/react-logo.png')} style={styles.logo} />
              <Text style={styles.brand}>BAR Motorcycle</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>SIGN UP</Text>
              <Text style={styles.cardSub}>Please enter your information</Text>

              <View style={styles.inputRow}>
                <FontAwesome5 name="envelope" size={16} style={styles.icon} />
                <TextInput placeholder="email" placeholderTextColor="#9aa0a6" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
              </View>

              <View style={styles.inputRow}>
                <FontAwesome name="user" size={16} style={styles.icon} />
                <TextInput placeholder="name" placeholderTextColor="#9aa0a6" style={styles.input} value={name} onChangeText={setName} />
              </View>

              <View style={styles.inputRow}>
                <FontAwesome name="phone" size={16} style={styles.icon} />
                <TextInput placeholder="telephone number" placeholderTextColor="#9aa0a6" style={styles.input} value={telephone} onChangeText={setTelephone} keyboardType="phone-pad" />
              </View>

              <View style={styles.inputRow}>
                <MaterialIcons name="lock-outline" size={18} style={styles.icon} />
                <TextInput placeholder="password" placeholderTextColor="#9aa0a6" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />
              </View>

              <View style={styles.inputRow}>
                <MaterialIcons name="lock-outline" size={18} style={styles.icon} />
                <TextInput placeholder="confirm password" placeholderTextColor="#9aa0a6" secureTextEntry style={styles.input} value={confirmPwd} onChangeText={setConfirmPwd} />
              </View>

              <TouchableOpacity style={styles.primaryButton} onPress={onSignUp} activeOpacity={0.85} disabled={loading}>
                <Text style={styles.primaryButtonText}>{loading ? 'Đang xử lý...' : 'SIGN UP'}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.footerLink} onPress={() => router.push('/login')}>
                <Text style={styles.footerLinkText}>I already have an account...</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </SafeAreaView>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, width: '100%', height: '100%' },
  safe: { flex: 1, justifyContent: 'center' },
  logoWrap: { alignItems: 'center', marginBottom: 8 },
  logo: { width: 110, height: 70, marginBottom: 6 },
  brand: { fontSize: 18, fontWeight: '700', color: '#0b3a1a' },

  card: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  cardTitle: { fontSize: 20, fontWeight: '800', textAlign: 'center', color: '#0b2b14' },
  cardSub: { fontSize: 12, color: '#5b6a5c', textAlign: 'center', marginBottom: 10 },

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

  footerLink: { marginTop: 10, alignItems: 'center' },
  footerLinkText: { color: '#7ec02e', fontWeight: '600' },
});
