import { useEffect, useState } from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './style';

let alertRef;

const setAlertRef = (ref) => {
  alertRef = ref;
};

export const Alert = {
  alert: (title, message, buttons, options) => {
    if (alertRef) {
      alertRef.show(title, message, buttons, options);
    } else {
      console.warn("CustomAlertProvider não foi inicializado no App.js");
    }
  }
};

export function CustomAlertProvider() {
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [buttons, setButtons] = useState([]);
  const [cancelable, setCancelable] = useState(false);

  useEffect(() => {
    setAlertRef({
      show: (t, m, b, o) => {
        setTitle(t || '');
        setMessage(m || '');
        setButtons(b && b.length > 0 ? b : [{ text: 'OK', onPress: () => {} }]);
        setCancelable(o?.cancelable || false);
        setVisible(true);
      }
    });
  }, []);

  const handleClose = () => {
    setVisible(false);
  };

  const handleButtonPress = (onPress) => {
    handleClose();
    if (onPress) onPress();
  };

  if (!visible) return null;

  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={() => {
        if (cancelable) handleClose();
      }}
    >
      <View style={styles.overlay}>
        <View style={styles.alertContainer}>
          {title !== '' && <Text style={styles.title}>{title}</Text>}
          {message !== '' && <Text style={styles.message}>{message}</Text>}

          <View style={styles.buttonContainer}>
            {buttons.map((btn, index) => {
              const isCancel = btn.style === 'cancel';
              const isDestructive = btn.style === 'destructive';
              
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.button,
                    isDestructive && styles.buttonDestructive,
                    isCancel && styles.buttonCancel,
                    buttons.length > 1 && { flex: 1, marginHorizontal: 4 }
                  ]}
                  onPress={() => handleButtonPress(btn.onPress)}
                >
                  <Text style={[
                    styles.buttonText,
                    isDestructive && styles.textDestructive,
                    isCancel && styles.textCancel
                  ]}>
                    {btn.text}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}