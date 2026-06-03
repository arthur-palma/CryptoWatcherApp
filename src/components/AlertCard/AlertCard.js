import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, LayoutAnimation, Text, TouchableOpacity, View } from 'react-native';
import { ScaleDecorator } from 'react-native-draggable-flatlist';
import Toast from 'react-native-toast-message';

import AlertEditForm from '../AlertEditForm/AlertEditForm';
import {
  actionButton,
  actionsContainer,
  card,
  leftContent,
  subtitleText,
  textContainer,
  titleText
} from './style';

export default function AlertCard({ item, onTogglePause, onDelete, onUpdate, currentPrice, drag, isActive }) {
  const [isEditing, setIsEditing] = useState(false);

  const formatPairName = (symbol) => {
    const quoteAssets = ['USDT', 'BRL', 'USDC', 'BTC', 'ETH', 'BNB'];
    const quote = quoteAssets.find(q => symbol.endsWith(q));
    if (quote) {
      const base = symbol.slice(0, -quote.length);
      return { display: `${base}/${quote}`, baseAsset: base, quoteAsset: quote };
    }
    return { display: symbol, baseAsset: symbol, quoteAsset: 'USD' };
  };

  const { display: displayPair, baseAsset, quoteAsset } = formatPairName(item.crypto);
  const isPaused = item.paused === true;
  const iconUrl = `https://assets.coincap.io/assets/icons/${baseAsset.toLowerCase()}@2x.png`;

  const getCurrencyFormatter = (currency) => {
    switch (currency) {
      case 'BRL': return { locale: 'pt-BR', style: 'currency', currency: 'BRL', decimals: 2 };
      case 'BTC':
      case 'ETH': return { locale: 'en-US', style: 'decimal', currency: currency, decimals: 8, suffix: ` ${currency}` };
      default: return { locale: 'en-US', style: 'currency', currency: 'USD', decimals: 2 };
    }
  };

  const fmtConfig = getCurrencyFormatter(quoteAsset);

  const formatMoney = (value) => {
    if (value === null || value === undefined) return '...';
    const formatted = new Intl.NumberFormat(fmtConfig.locale, { 
      style: fmtConfig.style, 
      currency: fmtConfig.currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: fmtConfig.decimals 
    }).format(value);
    return fmtConfig.suffix ? `${formatted}${fmtConfig.suffix}` : formatted;
  };

  const formattedTarget = formatMoney(item.targetPrice);
  const formattedCurrent = formatMoney(currentPrice);

  const handleToggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsEditing(!isEditing);
  };

  const handleFormSave = async (newData) => {
    try {
      if (onUpdate) {
        await onUpdate(item.id, newData);
        Toast.show({
          type: 'success',
          text1: 'Sucesso',
          text2: 'Alerta atualizado com sucesso!',
          position: 'top',
        });
      }
      handleToggleExpand();
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Erro',
        text2: 'Falha ao atualizar o alerta.',
        position: 'top',
      });
    }
  };

  return (
    <ScaleDecorator>
      <View 
        style={[
          card, 
          { backgroundColor: isActive ? '#45484bff' : '#323436ff' } 
        ]}
      >
        <TouchableOpacity 
          onLongPress={drag}
          disabled={isActive}
          activeOpacity={1}
          style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <View style={leftContent}>
            <View style={{ marginRight: 12 }}>
              <Image 
                source={{ uri: iconUrl }} 
                style={{ width: 32, height: 32, borderRadius: 16 }}
                resizeMode="contain"
              />
            </View>

            <View style={textContainer}>
               <Text style={titleText}>
                 {displayPair} <Text style={{ color: item.operation === 'SELL' ? '#4ade80' : '#fdc200', fontSize: 14 }}>
                   {item.operation === 'BUY' ? 'QUEDA' : 'ALTA'}
                 </Text>
               </Text>
               
               <Text style={subtitleText}>
                 Alvo: <Text style={{ color: '#FFF', fontWeight: 'bold' }}>{formattedTarget}</Text>
               </Text>
               <Text style={[subtitleText, { fontSize: 12, marginTop: 2 }]}>
                 Atual: {formattedCurrent}
               </Text>
            </View>
          </View>

          {!isEditing && (
            <View style={actionsContainer}>
              <TouchableOpacity style={actionButton} onPress={() => onTogglePause && onTogglePause(item.id, !isPaused)}>
                <Feather name={isPaused ? "bell-off" : "bell"} size={22} color={isPaused ? "#64748B" : "#0A84FF"} />
              </TouchableOpacity>

              <TouchableOpacity style={[actionButton, { marginLeft: 8 }]} onPress={() => onDelete && onDelete(item.id)}>
                <Feather name="trash-2" size={22} color="#FF453A" />
              </TouchableOpacity>
              
              <TouchableOpacity style={[actionButton, { marginLeft: 8 }]} onPress={handleToggleExpand}>
                <Feather name="edit-2" size={22} color="#8E8E93" />
              </TouchableOpacity>
            </View>
          )}
        </TouchableOpacity>

        {isEditing && (
          <AlertEditForm 
            initialData={item} 
            onCancel={handleToggleExpand} 
            onSave={handleFormSave} 
          />
        )}
      </View>
    </ScaleDecorator>
  );
}