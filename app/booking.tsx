import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
    Alert,
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

// DateTimePicker only on native; require at runtime so web bundler won't fail
let DateTimePicker: any = null;
if (Platform.OS !== 'web') {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  DateTimePicker = require('@react-native-community/datetimepicker').default;
}

export default function BookingScreen({ navigation }: any) {
  const [service, setService] = useState<'basic' | 'deluxe' | 'premium'>('basic');

  // date & time states
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<Date | null>(null);
  // for native picker: null | 'date' | 'time'
  const [showPickerMode, setShowPickerMode] = useState<null | 'date' | 'time'>(null);

  const [model, setModel] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const price = useMemo(() => (service === 'basic' ? 50000 : service === 'deluxe' ? 90000 : 150000), [service]);

  const openNativePicker = (mode: 'date' | 'time') => {
    if (!DateTimePicker) {
      Alert.alert('Picker not available', 'Date/time picker is only available on native.');
      return;
    }
    setShowPickerMode(mode);
  };

  const onNativeChange = (_event: any, selected?: Date) => {
    // Android: event called with undefined selected when dismissed
    setShowPickerMode(null);
    if (!selected) return;
    if (showPickerMode === 'date') {
      setDate(selected);
    } else if (showPickerMode === 'time') {
      setTime(selected);
    }
  };

  const formatDate = (d?: Date | null) => {
    const dat = d || new Date();
    const yyyy = dat.getFullYear();
    const mm = String(dat.getMonth() + 1).padStart(2, '0');
    const dd = String(dat.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const formatTime = (t?: Date | null) => {
    const tt = t || new Date();
    const hh = String(tt.getHours()).padStart(2, '0');
    const mi = String(tt.getMinutes()).padStart(2, '0');
    return `${hh}:${mi}`;
  };

  const placeBooking = () => {
    if (!model.trim() || !address.trim() || !date) {
      Alert.alert('Missing info', 'Please fill model, address and pick a date.');
      return;
    }
    const booking = {
      service,
      date: date?.toISOString(),
      time: time?.toISOString() ?? null,
      model,
      address,
      notes,
      price,
    };
    Alert.alert('Booking placed', `Service: ${service}\nPrice: Rp. ${formatCurrency(price)}`);
    if (navigation?.navigate) navigation.navigate('Home');
    // console.log(booking);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack?.()} style={styles.back}>
          <FontAwesome5 name="arrow-left" size={18} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Bike Spa Booking</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.label}>Choose service</Text>
          <View style={styles.row}>
            <Option label="Basic" active={service === 'basic'} onPress={() => setService('basic')} />
            <Option label="Deluxe" active={service === 'deluxe'} onPress={() => setService('deluxe')} />
            <Option label="Premium" active={service === 'premium'} onPress={() => setService('premium')} />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Pick date</Text>

          {Platform.OS === 'web' ? (
            <>
              <input
                type="date"
                value={formatDate(date)}
                onChange={(e: any) => {
                  const d = new Date(e.target.value + 'T00:00:00');
                  if (!isNaN(d.getTime())) setDate(d);
                }}
                style={stylesWeb.input}
              />
            </>
          ) : (
            <>
              <TouchableOpacity style={styles.inputButton} onPress={() => openNativePicker('date')}>
                <Ionicons name="calendar" size={18} color="#555" />
                <Text style={styles.inputText}>{date ? date.toDateString() : 'Select date'}</Text>
              </TouchableOpacity>
              {showPickerMode === 'date' && DateTimePicker ? (
                <DateTimePicker value={date || new Date()} mode="date" display={Platform.OS === 'android' ? 'calendar' : 'spinner'} onChange={onNativeChange} maximumDate={new Date(2100, 0, 1)} />
              ) : null}
            </>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Pick time</Text>

          {Platform.OS === 'web' ? (
            <>
              <input
                type="time"
                value={formatTime(time)}
                onChange={(e: any) => {
                  const parts = e.target.value.split(':');
                  if (parts.length >= 2) {
                    const now = time || new Date();
                    const d = new Date(now);
                    d.setHours(Number(parts[0]), Number(parts[1]), 0, 0);
                    setTime(d);
                  }
                }}
                style={stylesWeb.input}
              />
            </>
          ) : (
            <>
              <TouchableOpacity style={styles.inputButton} onPress={() => openNativePicker('time')}>
                <Ionicons name="time" size={18} color="#555" />
                <Text style={styles.inputText}>{time ? formatTime(time) : 'Select time'}</Text>
              </TouchableOpacity>
              {showPickerMode === 'time' && DateTimePicker ? (
                <DateTimePicker value={time || new Date()} mode="time" display={Platform.OS === 'android' ? 'clock' : 'spinner'} onChange={onNativeChange} />
              ) : null}
            </>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Motorcycle model</Text>
          <TextInput value={model} onChangeText={setModel} placeholder="e.g. Honda Vario 150" style={styles.input} />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Address</Text>
          <TextInput value={address} onChangeText={setAddress} placeholder="Your address" style={styles.input} />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Notes</Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Additional notes"
            style={[styles.input, { height: 80 }]}
            multiline
          />
        </View>

        <View style={styles.summary}>
          <Image source={{ uri: 'https://via.placeholder.com/80.png?text=Spa' }} style={styles.thumb} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontWeight: '700' }}>{capitalize(service)} Service</Text>
            <Text style={{ color: '#666', marginTop: 6 }}>Estimated price: Rp. {formatCurrency(price)}</Text>
            <Text style={{ color: '#666', marginTop: 4 }}>{date ? date.toDateString() : 'No date selected'}</Text>
            <Text style={{ color: '#666', marginTop: 2 }}>{time ? formatTime(time) : 'No time selected'}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.bookBtn} onPress={placeBooking}>
          <Text style={styles.bookText}>Place Booking • Rp. {formatCurrency(price)}</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const Option = ({ label, active, onPress }: any) => (
  <TouchableOpacity style={[styles.option, active && styles.optionActive]} onPress={onPress}>
    <Text style={[styles.optionText, active && styles.optionTextActive]}>{label}</Text>
  </TouchableOpacity>
);

function formatCurrency(n: number) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function capitalize(s: string) {
  if (!s) return s;
  return s[0].toUpperCase() + s.slice(1);
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8faf7' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  back: { padding: 6 },
  title: { fontWeight: '700', fontSize: 18, marginLeft: 6 },
  container: { padding: 16 },
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 12 },
  label: { fontWeight: '700', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  option: { flex: 1, padding: 10, borderRadius: 8, backgroundColor: '#f3f6f2', marginHorizontal: 4, alignItems: 'center' },
  optionActive: { backgroundColor: '#82b440' },
  optionText: { color: '#333', fontWeight: '600' },
  optionTextActive: { color: '#fff' },
  inputButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 8 },
  inputText: { marginLeft: 8, color: '#333' },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 8 },
  summary: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 10, marginTop: 6 },
  thumb: { width: 80, height: 80, borderRadius: 8 },
  bookBtn: { marginTop: 16, backgroundColor: '#82b440', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  bookText: { color: '#fff', fontWeight: '700' },
});

/* simple inline styles for web <input> elements */
const stylesWeb: any = {
  input: {
    width: '100%',
    padding: 10,
    borderRadius: 8,
    border: 'none',
    backgroundColor: '#fff',
    marginTop: 6,
    marginBottom: 6,
  },
};
