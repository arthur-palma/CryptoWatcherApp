import { Dimensions, Platform, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

const COLORS = {
  overlay: 'rgba(0, 0, 0, 0.75)',
  modalBg: '#323436',
  inputBg: '#4c4c52',
  inputBorder: '#4c4c52',
  primary: '#2563EB',
  secondaryBtnBg: '#3A3A4D',
  textWhite: '#FFFFFF',
  textLabel: '#A0A0B0',
  success: '#10B981',
  danger: '#EF4444',
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: width * 0.9,
    maxHeight: height * 0.85,
    backgroundColor: COLORS.modalBg,
    borderRadius: 24,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    textAlign: 'center',
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: COLORS.inputBg,
    color: COLORS.textWhite,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    marginBottom: 16,
    fontSize: 16,
  },
  listContainer: {
    maxHeight: 400,
  },
  cryptoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#3A3A4D',
  },
  cryptoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: '#3A3A4D',
  },
  cryptoIconFallback: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: '#3A3A4D',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#555',
  },
  cryptoIconFallbackText: {
    color: '#A0A0B0',
    fontWeight: 'bold',
    fontSize: 18,
  },
  cryptoInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  cryptoSymbol: {
    color: COLORS.textWhite,
    fontWeight: 'bold',
    fontSize: 16,
  },
  cryptoName: {
    color: COLORS.textLabel,
    fontSize: 12,
    textTransform: 'uppercase',
  },
  cryptoPriceContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  cryptoPrice: {
    color: COLORS.textWhite,
    fontWeight: '600',
    fontSize: 15,
  },
  inputLabel: {
    fontSize: 14,
    color: COLORS.textLabel,
    marginBottom: 8,
    marginTop: 16,
  },
  selectedCryptoDisplay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  selectedCryptoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedCryptoText: {
    color: COLORS.textWhite,
    fontWeight: 'bold',
    fontSize: 18,
  },
  changeCryptoButton: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  pickerWrapper: {
     backgroundColor: COLORS.inputBg,
     borderRadius: 12,
     borderWidth: 1,
     borderColor: COLORS.inputBorder,
     overflow: 'hidden',
     height: 54,
     justifyContent: 'center',
     ...Platform.select({
        android: { paddingHorizontal: 0 },
        ios: { paddingHorizontal: 10 }
     })
  },
  standardPicker: {
    color: COLORS.textWhite,
    height: 54,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 32,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: COLORS.secondaryBtnBg,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  saveButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
  },
  buttonText: {
    color: COLORS.textWhite,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export const getVariationStyle = (value: number) => ({
    color: value >= 0 ? COLORS.success : COLORS.danger,
    fontSize: 12,
    fontWeight: 'bold' as 'bold',
});

export const {
  modalOverlay,
  modalContent,
  modalTitle,
  inputLabel,
  pickerWrapper,
  standardPicker,
  buttonContainer,
  cancelButton,
  saveButton,
  buttonText,
  searchInput,
  listContainer,
  cryptoItem,
  cryptoIcon,
  cryptoIconFallback,
  cryptoIconFallbackText,
  cryptoInfo,
  cryptoSymbol,
  cryptoName,
  cryptoPriceContainer,
  cryptoPrice,
  selectedCryptoDisplay,
  selectedCryptoInfo,
  selectedCryptoText,
  changeCryptoButton
} = styles;