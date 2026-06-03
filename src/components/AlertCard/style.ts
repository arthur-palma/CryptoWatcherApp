import { StyleSheet } from 'react-native';

export const {
  card,
  leftContent,
  iconCircle,
  textContainer,
  titleText,
  subtitleText,
  actionsContainer,
  actionButton
} = StyleSheet.create({
  card: {
    backgroundColor: '#323436ff',
    borderRadius: 24,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'column', 
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    borderWidth: 2,
    borderColor: '#45484bff',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1, 
    marginRight: 8,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    justifyContent: 'center',
    flex: 1,
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitleText: {
    color: '#8E8E93',
    fontSize: 14,
    fontWeight: '500',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.05)', 
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  }
});