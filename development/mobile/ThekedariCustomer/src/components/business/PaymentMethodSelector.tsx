import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
  Image,
} from 'react-native';
// NativeWind v2+ uses className directly






interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
  isPopular?: boolean;
  isRecommended?: boolean;
}

interface PaymentMethodSelectorProps {
  selectedMethod?: string;
  onMethodSelect: (methodId: string) => void;
  showSavedCards?: boolean;
  style?: ViewStyle;
}

const paymentMethods: PaymentMethod[] = [
  {
    id: 'upi',
    name: 'UPI',
    icon: '📱',
    description: 'PhonePe, Google Pay, Paytm',
    isPopular: true,
    isRecommended: true,
  },
  {
    id: 'cash',
    name: 'Cash',
    icon: '💵',
    description: 'Pay after work completion',
    isPopular: true,
  },
  {
    id: 'card',
    name: 'Credit/Debit Card',
    icon: '💳',
    description: 'Visa, Mastercard, RuPay',
  },
  {
    id: 'netbanking',
    name: 'Net Banking',
    icon: '🏦',
    description: 'All major banks supported',
  },
  {
    id: 'wallet',
    name: 'Digital Wallet',
    icon: '📲',
    description: 'Paytm, MobiKwik, Amazon Pay',
  },
];

export const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  selectedMethod,
  onMethodSelect,
  showSavedCards = false,
  style,
}) => {
  const [selectedMethodId, setSelectedMethodId] = useState<string>(
    selectedMethod || 'upi'
  );

  const handleMethodSelect = (methodId: string) => {
    setSelectedMethodId(methodId);
    onMethodSelect(methodId);
  };

  const renderPaymentMethod = (method: PaymentMethod) => {
    const isSelected = selectedMethodId === method.id;

    return (
      <TouchableOpacity
        key={method.id}
        className={`border rounded-lg p-4 mb-3 ${
          isSelected 
            ? 'border-primary-500 bg-primary-50' 
            : 'border-gray-200 bg-white'
        }`}
        onPress={() => handleMethodSelect(method.id)}
        accessibilityRole="radio"
        accessibilityState={{ checked: isSelected }}
        accessibilityLabel={`${method.name} payment method`}
      >
        {/* Method Labels */}
        <View className="flex-row items-center justify-between mb-2">
          <View className="flex-row items-center">
            {method.isRecommended && (
              <View className="bg-primary-500 rounded-full px-2 py-1 mr-2">
                <Text className="text-xs font-medium text-white">
                  Recommended
                </Text>
              </View>
            )}
            {method.isPopular && !method.isRecommended && (
              <View className="bg-success-500 rounded-full px-2 py-1 mr-2">
                <Text className="text-xs font-medium text-white">
                  Popular
                </Text>
              </View>
            )}
          </View>

          {/* Selection Indicator */}
          <View 
            className={`w-5 h-5 rounded-full border-2 items-center justify-center ${
              isSelected 
                ? 'border-primary-500 bg-primary-500' 
                : 'border-gray-300'
            }`}
          >
            {isSelected && (
              <View className="w-2 h-2 rounded-full bg-white" />
            )}
          </View>
        </View>

        {/* Method Info */}
        <View className="flex-row items-center">
          <Text className="text-2xl mr-3" accessibilityLabel={`${method.name} icon`}>
            {method.icon}
          </Text>
          
          <View className="flex-1">
            <Text className="text-lg font-heading font-semibold text-gray-900">
              {method.name}
            </Text>
            <Text className="text-sm text-gray-600 mt-1">
              {method.description}
            </Text>
          </View>
        </View>

        {/* UPI Specific Options */}
        {method.id === 'upi' && isSelected && (
          <View className="mt-3 pt-3 border-t border-gray-200">
            <Text className="text-sm font-medium text-gray-700 mb-2">
              Quick UPI Options:
            </Text>
            <View className="flex-row items-center justify-between">
              <TouchableOpacity className="flex-1 bg-white border border-gray-200 rounded-lg p-2 mr-2 items-center">
                <Text className="text-xs text-gray-600">PhonePe</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 bg-white border border-gray-200 rounded-lg p-2 mr-2 items-center">
                <Text className="text-xs text-gray-600">Google Pay</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 bg-white border border-gray-200 rounded-lg p-2 items-center">
                <Text className="text-xs text-gray-600">Paytm</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Cash Payment Note */}
        {method.id === 'cash' && isSelected && (
          <View className="mt-3 pt-3 border-t border-gray-200">
            <View className="bg-warning-50 rounded-lg p-3">
              <Text className="text-sm text-warning-700">
                💡 <Text className="font-medium">Note:</Text> Cash payment 
                is collected after successful work completion. Keep exact change ready.
              </Text>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={style}>
      <Text className="text-lg font-heading font-semibold text-gray-900 mb-4">
        Choose Payment Method
      </Text>
      
      {paymentMethods.map(renderPaymentMethod)}

      {/* Security Note */}
      <View className="bg-trust-50 rounded-lg p-3 mt-2">
        <View className="flex-row items-center">
          <Text className="text-trust-600 mr-2">🔒</Text>
          <Text className="text-sm text-trust-700 flex-1">
            All payments are secured with 256-bit SSL encryption
          </Text>
        </View>
      </View>
    </View>
  );
};

export default PaymentMethodSelector;
