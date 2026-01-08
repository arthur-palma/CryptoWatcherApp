import { StyleSheet } from 'react-native';

const COLORS = {
  inputBg: '#4c4c52ff',
  inputBorder: '#424246ff',
  textWhite: '#FFFFFF',
  textPlaceholder: '#A0A0B0',
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    color: COLORS.textWhite,
    fontSize: 16,
    height: 54,
    paddingHorizontal: 16,
    width: '100%',
  },
});

export const { input } = styles;
export const placeholderTextColor = COLORS.textPlaceholder;