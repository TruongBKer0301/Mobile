import { FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavigator from '../components/bottom-navigator';

// DateTimePicker only on native; require at runtime so web bundler won't fail
let DateTimePicker: any = null;
if (Platform.OS !== 'web') {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  DateTimePicker = require('@react-native-community/datetimepicker').default;
}

export default function ProfileScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<'account' | 'edit'>('account');

  const [user, setUser] = useState({
    username: 'farid_wisnu22',
    displayName: 'Farid Wisnu Aji',
    email: 'faridwisnuaij22.k@gmail.com',
  });

  return mode === 'account' ? (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f2f2f2' }} edges={['top']}>
      <View style={{ flex: 1 }}>
        <ScrollView style={styles.screen} contentContainerStyle={[styles.container, { paddingBottom: 100 }]}>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <FontAwesome5 name="arrow-left" size={18} color="#333" />
            </TouchableOpacity>
            <Text style={styles.screenTitle}>Account Settings</Text>
          </View>

      <View style={styles.profileCard}>
        <Image source={require('../assets/images/avatar.jpg')} style={styles.avatar} />
        <View style={{ marginLeft: 12, flex: 1 }}>
          <Text style={styles.userHandle}>@{user.username}</Text>
          <Text style={styles.userName}>{user.displayName}</Text>
          <TouchableOpacity style={styles.linkBtn} onPress={() => setMode('edit')}>
            <Text style={styles.linkText}>Edit profile</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optText}>Shipping Address</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optText}>Payment Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Text style={styles.optText}>Bank / Card</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Security</Text>
        <TouchableOpacity style={styles.option}>
          <Text style={styles.optText}>Password</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Others</Text>
        <TouchableOpacity
          style={styles.option}
          onPress={() => {
            // go to notification settings
            router.push('/noti_setting');
          }}
        >
          <Text style={styles.optText}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.option}
          onPress={() => {
            // navigate to Help screen
            router.push('/help');
          }}
        >
          <Text style={styles.optText}>Help Center</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={() => Alert.alert('Logged out', 'You have been logged out.')}>
        <Text style={styles.logoutText}>LOG OUT</Text>
      </TouchableOpacity>

      <View style={{ height: 24 }} />
        </ScrollView>

        {/* Bottom Navigator */}
        <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
          <BottomNavigator activeTab="profile" />
        </View>
      </View>
    </SafeAreaView>
  ) : (
    <EditProfile onBack={() => setMode('account')} user={user} onSave={(u) => { setUser(u); setMode('account'); }} />
  );
}

function EditProfile({ onBack, user, onSave }) {
  const sample = user || {
    username: 'farid_wisnu22',
    name: 'Farid Wisnu Aji',
    gender: 'Male',
    birthdate: '2000-10-22',
    phone: '085292713407',
    email: 'faridwisnuaij22.k@gmail.com',
  };

  const [username, setUsername] = useState(sample.username);
  const [name, setName] = useState(sample.name);
  const [gender, setGender] = useState(sample.gender);

  const toDate = (s: string) => {
    const d = new Date(s);
    return isNaN(d.getTime()) ? new Date() : d;
  };
  const [birthdate, setBirthdate] = useState<Date>(toDate(sample.birthdate));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [phone, setPhone] = useState(sample.phone);
  const [email, setEmail] = useState(sample.email);

  const formatDate = (d: Date) => {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleSave = () => {
    if (!username.trim() || !name.trim()) {
      Alert.alert('Validation', 'Username and name cannot be empty.');
      return;
    }
    Alert.alert('Saved', 'Your profile has been updated.');
    onSave({ username, displayName: name, email, phone, gender, birthdate: formatDate(birthdate) });
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <FontAwesome5 name="arrow-left" size={18} color="#333" />
        </TouchableOpacity>
      </View>

      <View style={styles.editCard}>
        <TouchableOpacity style={styles.avatarUpload}>
          <Image source={require('../assets/images/avatar.jpg')} style={styles.avatarLarge} />
          <Text style={styles.uploadText}>Change Photo</Text>
        </TouchableOpacity>

        <View style={styles.field}>
          <Text style={styles.label}>Username</Text>
          <TextInput style={styles.input} value={username} onChangeText={setUsername} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Gender</Text>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity onPress={() => setGender('Male')} style={[styles.radio, { marginRight: 12 }]}>
              <Text>{gender === 'Male' ? '☑' : '☐'} Male</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setGender('Female')} style={styles.radio}>
              <Text>{gender === 'Female' ? '☑' : '☐'} Female</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Birthdate</Text>

          {Platform.OS === 'web' ? (
            // web: render native HTML date input so user gets calendar picker
            // style kept simple; value in yyyy-mm-dd
            // eslint-disable-next-line react/no-unknown-property
            <input
              type="date"
              value={formatDate(birthdate)}
              onChange={(e: any) => {
                const d = new Date(e.target.value);
                if (!isNaN(d.getTime())) setBirthdate(d);
              }}
              style={{
                width: '100%',
                padding: 10,
                borderRadius: 8,
                borderWidth: 0,
                backgroundColor: '#f7f7f7',
              }}
            />
          ) : (
            <>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setShowDatePicker(true)}
                style={[styles.input, { justifyContent: 'center' }]}
              >
                <Text>{formatDate(birthdate)}</Text>
              </TouchableOpacity>

              {showDatePicker && DateTimePicker && (
                <DateTimePicker
                  value={birthdate}
                  mode="date"
                  display={Platform.OS === 'android' ? 'calendar' : 'spinner'}
                  maximumDate={new Date()}
                  onChange={(_event: any, selected: Date | undefined) => {
                    setShowDatePicker(false);
                    if (selected) setBirthdate(selected);
                  }}
                />
              )}
            </>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Phone</Text>
          <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
        </View>

        <View style={[styles.field, { alignItems: 'center' }]}>
          <Text style={styles.label}>Social Accounts</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity accessibilityLabel="Google" style={{ marginRight: 16 }}>
              <FontAwesome5 name="google" size={20} color="#DB4437" />
            </TouchableOpacity>
            <TouchableOpacity accessibilityLabel="Facebook">
              <FontAwesome5 name="facebook-f" size={20} color="#1877F2" />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>SAVE</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#f2f2f2' },
  container: { padding: 16, paddingBottom: 40 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  backBtn: { padding: 6 },
  backText: { color: '#333' },
  screenTitle: { fontSize: 18, fontWeight: '700', marginTop: 6 },

  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  userHandle: { color: '#666', marginBottom: 4 },
  userName: { fontWeight: '700', fontSize: 16 },
  linkBtn: { marginTop: 8 },
  linkText: { color: '#6aa84f' },

  section: { marginTop: 12 },
  sectionTitle: { color: '#8a8a8a', marginBottom: 8 },
  option: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  optText: { fontSize: 14 },

  logoutBtn: {
    marginTop: 16,
    backgroundColor: '#82b440',
    padding: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  logoutText: { color: '#fff', fontWeight: '700' },

  editCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
  },
  avatarUpload: { alignItems: 'center', marginBottom: 12 },
  avatarLarge: { width: 88, height: 88, borderRadius: 44 },
  uploadText: { color: '#6aa84f', marginTop: 6 },

  field: { marginBottom: 12 },
  label: { color: '#888', marginBottom: 6 },
  input: {
    backgroundColor: '#f7f7f7',
    padding: 10,
    borderRadius: 8,
  },
  radio: { padding: 6 },

  saveBtn: {
    marginTop: 8,
    backgroundColor: '#82b440',
    padding: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontWeight: '700' },
});
