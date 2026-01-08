import { Dimensions, Platform, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

const COLORS = {
  overlay: 'rgba(0, 0, 0, 0.75)',
  modalBg: '#323436ff',
  inputBg: '#4c4c52ff',
  inputBorder: '#4c4c52ff',
  primary: '#2563EB',
  secondaryBtnBg: '#3A3A4D',
  textWhite: '#FFFFFF',
  textLabel: '#A0A0B0',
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
    backgroundColor: COLORS.modalBg,
    borderRadius: 24,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    textAlign: 'center',
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    color: COLORS.textLabel,
    marginBottom: 8,
    marginTop: 16,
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
} = styles;