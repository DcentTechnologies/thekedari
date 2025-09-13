import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  ViewStyle,
} from 'react-native';
// NativeWind v2+ uses className directly





interface ServiceCategoryCardProps {
  title: string;
  icon: string;
  description: string;
  availableWorkers: number;
  averagePrice: string;
  isPopular?: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

export const ServiceCategoryCard: React.FC<ServiceCategoryCardProps> = ({
  title,
  icon,
  description,
  availableWorkers,
  averagePrice,
  isPopular = false,
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity
      className={`bg-white rounded-xl p-4 mb-4 shadow-sm border ${
        isPopular ? 'border-primary-200 bg-primary-50' : 'border-gray-100'
      }`}
      onPress={onPress}
      style={style}
      activeOpacity={0.9}
      accessibilityRole="button"
      accessibilityLabel={`${title} service category`}
    >
      {/* Popular Badge */}
      {isPopular && (
        <View className="absolute -top-2 -right-2 bg-primary-500 rounded-full px-3 py-1">
          <Text className="text-xs font-medium text-white">
            Popular
          </Text>
        </View>
      )}

      {/* Icon and Title */}
      <View className="flex-row items-center mb-3">
        <View className="w-12 h-12 bg-primary-100 rounded-lg items-center justify-center mr-4">
          <Text className="text-2xl" accessibilityLabel={`${title} icon`}>
            {icon}
          </Text>
        </View>
        
        <View className="flex-1">
          <Text className="text-lg font-heading font-semibold text-gray-900">
            {title}
          </Text>
          <Text className="text-sm text-gray-600 mt-1">
            {description}
          </Text>
        </View>
      </View>

      {/* Availability and Pricing Info */}
      <View className="flex-row items-center justify-between bg-gray-50 rounded-lg p-3">
        <View className="flex-row items-center">
          <View className="w-2 h-2 bg-success-500 rounded-full mr-2" />
          <Text className="text-sm text-gray-700">
            {availableWorkers} workers available
          </Text>
        </View>
        
        <Text className="text-sm font-medium text-primary-600">
          From {averagePrice}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ServiceCategoryCard;
