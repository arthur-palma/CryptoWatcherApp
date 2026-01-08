import { Platform, StatusBar, StyleSheet } from 'react-native';

const _COLORS = {
  background: '#16161bff',
  cardBg: '#323436ff',
  primary: '#0A84FF',
  textPrimary: '#FFFFFF',
  textSecondary: '#94A3B8',
  success: '#32D74B',
  danger: '#FF453A',
  bottomNavBg: '#0F172A',
  borderColor: '#45484bff',
};

export const COLORS = _COLORS;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: _COLORS.background,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) + 10 : 60,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  welcomeText: {
    color: _COLORS.textPrimary,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  logoutButton: {
    padding: 8,
  },
  tickerWrapper: {
    backgroundColor: _COLORS.cardBg,
    borderRadius: 20,
    height: 50,
    marginBottom: 35,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: _COLORS.borderColor,
  },
  tickerContentContainer: {
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  tickerItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tickerSymbol: {
    color: _COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
  tickerPrice: {
    color: _COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  tickerChangeSuccess: {
    color: _COLORS.success,
    fontSize: 15,
    fontWeight: '700',
  },
  tickerChangeDanger: {
    color: _COLORS.danger,
    fontSize: 15,
    fontWeight: '700',
  },
  tickerSeparator: {
    width: 20,
    height: '100%',
  },
  sectionTitle: {
    color: _COLORS.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 20,
  },
  emptyText: {
    color: _COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 60,
    fontSize: 18,
  },
  fab: {
    position: 'absolute',
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    right: 24,
    bottom: 100,
    backgroundColor: _COLORS.primary,
    borderRadius: 32,
    shadowColor: _COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 15,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: _COLORS.bottomNavBg,
    borderTopWidth: 1,
    borderTopColor: _COLORS.borderColor,
    paddingTop: 12,
    paddingHorizontal: 40,
    justifyContent: 'space-around',
    paddingBottom: Platform.OS === 'ios' ? 34 : 15, 
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 6,
    color: _COLORS.textSecondary,
  },
  navTextActive: {
    color: _COLORS.primary,
  },
});

export const {
  container,
  contentContainer,
  header,
  welcomeText,
  logoutButton,
  tickerWrapper,
  tickerContentContainer,
  tickerItemContainer,
  tickerSymbol,
  tickerPrice,
  tickerChangeSuccess,
  tickerChangeDanger,
  tickerSeparator,
  sectionTitle,
  emptyText,
  fab,
  bottomNav,
  navItem,
  navText,
  navTextActive,
} = styles;