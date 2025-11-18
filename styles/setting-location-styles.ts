import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');
const isTablet = width > 768;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: width * 0.04,
    paddingVertical: isTablet ? 20 : 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: isTablet ? 22 : 18,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  addressList: {
    paddingHorizontal: width * 0.04,
    paddingTop: 20,
  },
  addressCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: isTablet ? 20 : 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  addressCardPrimary: {
    backgroundColor: '#E8F5E9',
    borderWidth: 2,
    borderColor: '#4A7C59',
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkboxContainer: {
    marginRight: 12,
    padding: 4,
  },
  addressName: {
    fontSize: isTablet ? 18 : 16,
    fontWeight: 'bold',
    color: '#333',
  },
  primaryBadge: {
    fontSize: isTablet ? 12 : 10,
    color: '#4A7C59',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  addressBodyContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  addressBody: {
    flex: 1,
    marginRight: 12,
  },
  homeIconButton: {
    padding: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addressText: {
    fontSize: isTablet ? 15 : 13,
    color: '#666',
    lineHeight: isTablet ? 22 : 20,
    marginBottom: 4,
  },
  addButton: {
    backgroundColor: '#fff',
    paddingVertical: isTablet ? 18 : 16,
    borderRadius: 12,
    marginHorizontal: width * 0.04,
    marginTop: 10,
    marginBottom: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4A7C59',
    borderStyle: 'solid',
  },
  addButtonText: {
    fontSize: isTablet ? 16 : 14,
    fontWeight: '600',
    color: '#4A7C59',
  },
});
