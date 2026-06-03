import { StyleSheet } from 'react-native';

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
    justifyContent: 'center',
    padding: 24,
    backgroundColor: _COLORS.background,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoIcon: {
    marginBottom: 10,
    width: 120,
    height: 120, 
    resizeMode: 'contain',
  },
  title: {
    color: _COLORS.textPrimary,
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: _COLORS.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20, // Adicionei para textos longos de instrução não colarem na borda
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
  forgotPasswordBtn: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    color: _COLORS.textSecondary,
    fontSize: 14,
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
  registerButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
    padding: 10,
  },
  registerTextCommon: {
    color: _COLORS.textSecondary,
    fontSize: 15,
  },
  registerTextLink: {
    color: _COLORS.primary,
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export const {
  container, scrollContent, headerContainer, logoIcon, title, subtitle,
  inputContainer, inputIcon, inputField, passwordToggleBtn,
  forgotPasswordBtn, forgotPasswordText,
  button, buttonText,
  registerButton, registerTextCommon, registerTextLink
} = styles;