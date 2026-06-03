import { StyleSheet } from 'react-native';

export const {
  editContainer,
  inputLabel,
  pickerWrapper,
  standardPicker,
  buttonContainer,
  cancelButton,
  saveButton,
  buttonText
} = StyleSheet.create({
  editContainer: {
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#444',
    paddingTop: 10
  },
  inputLabel: {
    color: '#8E8E93',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  pickerWrapper: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#45484bff',
    overflow: 'hidden',
  },
  standardPicker: {
    color: '#FFFFFF',
    height: 50,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 5,
  },
  cancelButton: {
    flex: 1,
    marginRight: 5,
    backgroundColor: '#3a3a3c',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButton: {
    flex: 1,
    marginLeft: 5,
    backgroundColor: '#0A84FF',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  }
});