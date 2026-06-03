import { StyleSheet } from 'react-native';

export const COLORS = {
  background: '#323436ff', 
  border: '#45484bff',
  text: '#FFFFFF',
  overlay: 'rgba(0,0,0,0.7)',
  selected: 'rgba(255,255,255,0.05)',
  success: '#4ade80'
};

export const styles = StyleSheet.create({
  pickerButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
    paddingHorizontal: 10, 
  },
  pickerButtonText: {
    fontSize: 16,
    color: COLORS.text,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.overlay,
  },
  modalContent: {
    width: '85%',
    backgroundColor: COLORS.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    maxHeight: '50%',
    paddingVertical: 8,
    elevation: 10,
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  selectedOptionItem: {
    backgroundColor: COLORS.selected,
  },
  optionText: {
    fontSize: 16,
    color: COLORS.text,
  },
  selectedOptionText: {
    fontWeight: '700',
    color: COLORS.success,
  },
});