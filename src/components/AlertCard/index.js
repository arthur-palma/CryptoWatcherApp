import { Feather } from '@expo/vector-icons';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { ScaleDecorator } from 'react-native-draggable-flatlist';
import {
  actionButton,
  actionsContainer,
  card,
  iconCircle,
  leftContent,
  subtitleText,
  textContainer,
  titleText
} from './style';

export default function AlertCard({ item, onTogglePause, onDelete, currentPrice, drag, isActive }) {
  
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

  const handleNotificationPress = () => { if (onTogglePause) onTogglePause(item.id, !isPaused); };
  const handleDeletePress = () => { if (onDelete) onDelete(item.id); };

  return (
    <ScaleDecorator>
      <TouchableOpacity 
        onLongPress={drag}
        disabled={isActive}
        activeOpacity={1}
        style={[
          card, 
          { backgroundColor: isActive ? '#45484bff' : '#323436ff' } 
        ]}
      >
        <View style={leftContent}>
          <View style={[iconCircle, { backgroundColor: '#2C2C2E', overflow: 'hidden' }]}>
             <Image 
               source={{ uri: iconUrl }} 
               style={{ width: 32, height: 32, borderRadius: 16 }}
               resizeMode="contain"
             />
          </View>

          <View style={textContainer}>
             <Text style={titleText}>
               {displayPair} <Text style={{ color: item.operation === 'BUY' ? '#4ade80' : '#f87171', fontSize: 14 }}>
                 {item.operation === 'BUY' ? 'COMPRA' : 'VENDA'}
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

        <View style={actionsContainer}>
          <TouchableOpacity style={actionButton} onPress={handleNotificationPress} activeOpacity={0.7}>
            <Feather name={isPaused ? "bell-off" : "bell"} size={22} color={isPaused ? "#64748B" : "#0A84FF"} />
          </TouchableOpacity>

          <TouchableOpacity style={[actionButton, { marginLeft: 8 }]} onPress={handleDeletePress} activeOpacity={0.7}>
            <Feather name="trash-2" size={22} color="#FF453A" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </ScaleDecorator>
  );
}