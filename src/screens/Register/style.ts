import { Platform, StatusBar, StyleSheet } from 'react-native';

const _COLORS = {
  background: '#16161bff',
  inputBg: '#1E293B',
  primary: '#007BFF',
  textPrimary: '#FFFFFF',
  textSecondary: '#94A3B8',
  borderColor: '#334155',
};

export const COLORS = _COLORS;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: _COLORS.background,
  },
  headerContainer: {
    marginBottom: 30,
    marginTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) + 10 : 20,
  },
  backButton: {
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  title: {
    color: _COLORS.textPrimary,
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: _COLORS.textSecondary,
    fontSize: 16,
  },
  inputContainer: {
     flexDirection: 'row',
     alignItems: 'center',
     backgroundColor: _COLORS.inputBg,
     borderRadius: 12,
     marginBottom: 16,
     paddingHorizontal: 14,
     height: 56,
     borderWidth: 1,
     borderColor: _COLORS.borderColor,
  },
  inputIcon: {
    marginRight: 12,
  },
  inputField: {
     flex: 1,
     color: _COLORS.textPrimary,
     fontSize: 16,
     height: '100%',
  },
  passwordToggleBtn: {
    padding: 8,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 8,
  },
  checkboxIcon: {
    marginRight: 10,
  },
  termsText: {
    color: _COLORS.textSecondary,
    fontSize: 14,
    flex: 1,
  },
  button: {
    backgroundColor: _COLORS.primary,
    width: '100%',
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: _COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: _COLORS.textPrimary,
    fontSize: 18,
    fontWeight: 'bold'
  },
  loginLinkButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 10,
    marginBottom: 20,
  },
  loginLinkTextCommon: {
    color: _COLORS.textSecondary,
    fontSize: 15,
  },
  loginLinkTextHighlight: {
    color: _COLORS.primary,
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export const {
  container, scrollContent, headerContainer, backButton, title, subtitle,
  inputContainer, inputIcon, inputField, passwordToggleBtn,
  termsContainer, checkboxIcon, termsText,
  button, buttonText,
  loginLinkButton, loginLinkTextCommon, loginLinkTextHighlight
} = styles;