import React from 'react';
import {
  View,
  Text,
  ViewStyle,
  TextStyle,
} from 'react-native';
// NativeWind v2+ uses className directly




interface PriceBreakdown {
  label: string;
  amount: number;
  isTotal?: boolean;
  isDiscount?: boolean;
}

interface PriceDisplayProps {
  amount: number;
  currency?: string;
  size?: 'sm' | 'md' | 'lg';
  showCurrency?: boolean;
  breakdown?: PriceBreakdown[];
  showTransparentLabel?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  amount,
  currency = '₹',
  size = 'md',
  showCurrency = true,
  breakdown,
  showTransparentLabel = false,
  style,
  textStyle,
}) => {
  const getSizeStyles = () => {
    const styles = {
      sm: {
        price: 'text-lg',
        currency: 'text-base',
        breakdown: 'text-sm',
      },
      md: {
        price: 'text-2xl',
        currency: 'text-lg',
        breakdown: 'text-base',
      },
      lg: {
        price: 'text-3xl',
        currency: 'text-xl',
        breakdown: 'text-lg',
      },
    };
    return styles[size];
  };

  const formatAmount = (value: number) => {
    return value.toLocaleString('en-IN');
  };

  const sizeStyles = getSizeStyles();

  return (
    <View style={style}>
      {/* Main Price Display */}
      <View className="flex-row items-baseline">
        {showCurrency && (
          <Text 
            className={`${sizeStyles.currency} font-medium text-gray-700`}
            style={textStyle}
          >
            {currency}
          </Text>
        )}
        <Text 
          className={`${sizeStyles.price} font-heading font-bold text-gray-900 ml-1`}
          style={textStyle}
          accessibilityLabel={`Price ${currency}${formatAmount(amount)}`}
        >
          {formatAmount(amount)}
        </Text>
      </View>

      {/* Transparent Pricing Label */}
      {showTransparentLabel && (
        <View className="flex-row items-center mt-1">
          <View className="w-2 h-2 bg-success-500 rounded-full mr-2" />
          <Text className="text-sm text-success-600 font-medium">
            No hidden fees
          </Text>
        </View>
      )}

      {/* Price Breakdown */}
      {breakdown && breakdown.length > 0 && (
        <View className="mt-3 bg-gray-50 rounded-lg p-3">
          <Text className="text-sm font-medium text-gray-700 mb-2">
            Price Breakdown:
          </Text>
          
          {breakdown.map((item, index) => (
            <View 
              key={index}
              className={`flex-row items-center justify-between py-1 ${
                item.isTotal ? 'border-t border-gray-200 pt-2 mt-1' : ''
              }`}
            >
              <Text 
                className={`${sizeStyles.breakdown} ${
                  item.isTotal 
                    ? 'font-semibold text-gray-900' 
                    : 'text-gray-600'
                }`}
              >
                {item.label}
              </Text>
              
              <Text 
                className={`${sizeStyles.breakdown} ${
                  item.isTotal 
                    ? 'font-semibold text-gray-900' 
                    : item.isDiscount
                      ? 'text-success-600'
                      : 'text-gray-700'
                }`}
              >
                {item.isDiscount ? '-' : ''}{currency}{formatAmount(item.amount)}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export default PriceDisplay;
