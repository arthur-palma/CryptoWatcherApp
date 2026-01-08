import { Dimensions, StyleSheet } from 'react-native';

const { height } = Dimensions.get('window');

const COLORS = {
  overlay: 'rgba(0, 0, 0, 0.75)',
  modalBg: '#323436ff',
  inputBg: '#484b4eff',
  inputBorder: '#45484bff',
  primary: '#2563EB',
  textWhite: '#FFFFFF',
  textLabel: '#A0A0B0',
  textPlaceholder: '#666677',
  separator: '#272727ff',
  iconColor: '#A0A0B0',
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: COLORS.textLabel,
    marginBottom: 8,
    fontWeight: '500',
  },
  selector: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  selectorText: {
    fontSize: 16,
    color: COLORS.textWhite,
    flex: 1,
  },
  placeholder: {
    color: COLORS.textPlaceholder,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.modalBg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    maxHeight: height * 0.8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    marginBottom: 16,
    textAlign: 'center',
  },
  searchInput: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    color: COLORS.textWhite,
    fontSize: 16,
    height: 50,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  list: {
    marginBottom: 16,
  },
  option: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.separator,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionText: {
    fontSize: 16,
    color: COLORS.textWhite,
  },
  closeButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  closeText: {
    color: COLORS.textWhite,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export const {
  container,
  label,
  selector,
  selectorText,
  placeholder,
  modalOverlay,
  modalContent,
  modalTitle,
  searchInput,
  list,
  option,
  optionText,
  closeButton,
  closeText,
} = styles;

export const searchPlaceholderColor = COLORS.textPlaceholder;
export const selectorIconColor = COLORS.iconColor;
export const selectedItemColor = COLORS.primary;