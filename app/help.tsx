import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// color constants
const COLORS = {
  LIGHT_GREEN: '#E6EAE0',
  MEDIUM_GREEN: '#D6E2D0',
  DARK_GREEN: '#387A4C',
};

const FAQItem = ({ question, answer, isInitiallyOpen = false }: any) => {
  const [isOpen, setIsOpen] = useState(isInitiallyOpen);

  return (
    <View style={styles.faqContainer}>
      <TouchableOpacity
        style={[styles.faqQuestionBar, isOpen && styles.faqQuestionBarOpen]}
        onPress={() => setIsOpen(!isOpen)}
      >
        <Text style={styles.faqQuestionText}>{question}</Text>
        <Ionicons name={isOpen ? 'chevron-up' : 'chevron-forward'} size={20} color={COLORS.DARK_GREEN} />
      </TouchableOpacity>
      {isOpen && (
        <View style={styles.faqAnswer}>
          <Text style={styles.faqAnswerText}>{answer}</Text>
        </View>
      )}
    </View>
  );
};

export default function HelpCenterScreen() {
  const router = useRouter();

  const faqData = [
    {
      id: 1,
      question: 'How long does it take to deliver my order?',
      answer:
        "The product will be shipped from the store 1 day after payment has been made and will arrive in approximately 2-5 days, depending on the buyer's location.",
      isInitiallyOpen: true,
    },
    {
      id: 2,
      question: 'How do I confirm payment?',
      answer:
        'The buyer does not need to upload proof of payment because it is automatically managed by the system. If the payment is successful, the transaction status on the page will automatically change from "Not Paid" to "Packaged".',
    },
  ];

  return (
    <SafeAreaView style={styles.screenContainer}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            try {
              router.back();
            } catch {
              // fallback: go to root
              try {
                router.push('/');
              } catch {
                /* no-op */
              }
            }
          }}
        >
          <FontAwesome5 name="arrow-left" size={18} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
      </View>

      <View style={styles.mainContentContainer}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.searchBarContainer}>
            <TextInput style={styles.searchInput} placeholder="What would you like to ask?" placeholderTextColor="#A9A9A9" />
          </View>

          <Text style={styles.faqTitle}>FAQ</Text>
          {faqData.map((item) => (
            <FAQItem key={item.id} question={`${item.id}. ${item.question}`} answer={item.answer} isInitiallyOpen={item.isInitiallyOpen} />
          ))}

          <View style={{ height: 100 }} />
        </ScrollView>
      </View>

      <View style={[styles.footerContainer, { backgroundColor: COLORS.LIGHT_GREEN }]}>
        <View style={styles.footerInnerBar} />
        <View style={styles.contactRow}>
          <Text style={styles.contactUsText}>CONTACT US</Text>
          <View style={styles.callCenterBox}>
            <Ionicons name="call-outline" size={20} color={COLORS.DARK_GREEN} />
            <Text style={[styles.callCenterText, { color: COLORS.DARK_GREEN }]}>Call Center</Text>
            <Text style={[styles.phoneNumberText, { color: COLORS.DARK_GREEN }]}>220510</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  headerContainer: {
    paddingTop: 18,
    paddingHorizontal: 15,
    backgroundColor: '#F5F5F5',
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    paddingRight: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  mainContentContainer: {
    flex: 1,
    backgroundColor: '#EEF2EB',
    marginTop: 10,
  },
  scrollContent: {
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  searchBarContainer: {
    backgroundColor: '#D6E2D0',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
    marginTop: 10,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    color: '#000',
  },
  faqTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 10,
  },
  faqContainer: {
    marginBottom: 5,
  },
  faqQuestionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#D6E2D0',
    padding: 15,
    borderRadius: 5,
  },
  faqQuestionBarOpen: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  faqQuestionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.DARK_GREEN,
    marginRight: 10,
  },
  faqAnswer: {
    backgroundColor: COLORS.LIGHT_GREEN,
    padding: 15,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  faqAnswerText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  footerInnerBar: {
    width: 40,
    height: 4,
    backgroundColor: '#A9A9A9',
    alignSelf: 'center',
    borderRadius: 2,
    marginBottom: 10,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contactUsText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    letterSpacing: 1,
  },
  callCenterBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    padding: 5,
    borderRadius: 5,
  },
  callCenterText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 5,
  },
  phoneNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});