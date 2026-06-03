import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { FlatList, Modal, Text, TextInput, TouchableOpacity, View } from 'react-native';

import {
  closeButton,
  closeText,
  container,
  label as labelStyle,
  list,
  modalContent,
  modalOverlay,
  modalTitle,
  option,
  optionText,
  placeholder as placeholderStyle,
  searchInput,
  searchPlaceholderColor,
  selectedItemColor,
  selector,
  selectorIconColor,
  selectorText
} from './style';

export default function SearchableSelector({ label, options, selectedValue, onSelect, placeholder }) {
  const [visible, setVisible] = useState(false);
  const [searchText, setSearchText] = useState('');

  const filteredOptions = (options || []).filter(item => 
    item.toUpperCase().includes(searchText.toUpperCase())
  );

  const handleOpen = () => {
    if (options && options.length > 0) {
      setVisible(true);
    }
  };

  const handleClose = () => {
    setVisible(false);
    setSearchText('');
  };

  const handleSelect = (item) => {
    onSelect(item);
    handleClose();
  };

  const isDisabled = !options || options.length === 0;

  return (
    <View style={container}>
      {label && <Text style={labelStyle}>{label}</Text>}
      
      <TouchableOpacity 
        style={[selector, isDisabled && { opacity: 0.5 }]} 
        onPress={handleOpen}
        activeOpacity={isDisabled ? 1 : 0.7}
      >
        <Text style={[selectorText, !selectedValue && placeholderStyle]} numberOfLines={1}>
          {selectedValue || placeholder || "Selecione..."}
        </Text>
        <Feather name="chevron-down" size={20} color={selectorIconColor} />
      </TouchableOpacity>

      <Modal 
        visible={visible} 
        animationType="slide" 
        transparent={true} 
        onRequestClose={handleClose}
      >
        <View style={modalOverlay}>
          <View style={modalContent}>
            <Text style={modalTitle}>{label || "Selecione"}</Text>
            
            <TextInput
              style={searchInput}
              placeholder="Buscar..."
              placeholderTextColor={searchPlaceholderColor}
              value={searchText}
              onChangeText={setSearchText}
            />

            <FlatList
              data={filteredOptions}
              keyExtractor={(item, index) => item + index}
              style={list}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => {
                const isSelected = item === selectedValue;
                return (
                  <TouchableOpacity 
                    style={option} 
                    onPress={() => handleSelect(item)}
                  >
                    <Text style={[optionText, isSelected && { color: selectedItemColor, fontWeight: 'bold' }]}>
                      {item}
                    </Text>
                    {isSelected && <Feather name="check" size={20} color={selectedItemColor} />}
                  </TouchableOpacity>
                );
              }}
              ListEmptyComponent={
                <View style={option}>
                  <Text style={[optionText, placeholderStyle, { textAlign: 'center' }]}>
                    Nenhuma opção encontrada
                  </Text>
                </View>
              }
            />

            <TouchableOpacity style={closeButton} onPress={handleClose}>
              <Text style={closeText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}