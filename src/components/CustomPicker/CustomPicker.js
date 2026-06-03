import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Modal, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, styles } from './style';

const Item = () => null;

const CustomPicker = ({ selectedValue, onValueChange, children, style, dropdownIconColor }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const options = React.Children.toArray(children).map((child) => ({
    label: child.props.label,
    value: child.props.value,
    color: child.props.color,
  }));

  const selectedItem = options.find((opt) => opt.value === selectedValue);
  const displayLabel = selectedItem ? selectedItem.label : 'Selecione...';

  const handleSelect = (value) => {
    onValueChange(value);
    setModalVisible(false);
  };

  return (
    <View>
      <TouchableOpacity
        style={[styles.pickerButton, style]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.7}
      >
        <Text style={[styles.pickerButtonText, { color: selectedItem?.color || COLORS.text }]}>
          {displayLabel}
        </Text>
        <Feather name="chevron-down" size={20} color={dropdownIconColor || COLORS.text} />
      </TouchableOpacity>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={options}
              keyExtractor={(item) => String(item.value)}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.optionItem,
                    item.value === selectedValue && styles.selectedOptionItem
                  ]}
                  onPress={() => handleSelect(item.value)}
                >
                  <Text style={[
                    styles.optionText, 
                    item.value === selectedValue && styles.selectedOptionText,
                    { color: item.color || COLORS.text }
                  ]}>
                    {item.label}
                  </Text>
                  
                  {item.value === selectedValue && (
                    <Feather name="check" size={18} color={COLORS.success} />
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

CustomPicker.Item = Item;

export default CustomPicker;