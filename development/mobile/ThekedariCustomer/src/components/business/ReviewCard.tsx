import React from 'react';
import {
  View,
  Text,
  Image,
  ViewStyle,
} from 'react-native';
// NativeWind v2+ uses className directly
import { StarRating } from '../ui/StarRating';





interface ReviewCardProps {
  reviewId: string;
  customerName: string;
  customerAvatar?: string;
  rating: number;
  reviewText: string;
  jobType: string;
  reviewDate: string;
  isVerifiedCustomer?: boolean;
  beforePhoto?: string;
  afterPhoto?: string;
  helpfulCount?: number;
  style?: ViewStyle;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({
  reviewId,
  customerName,
  customerAvatar,
  rating,
  reviewText,
  jobType,
  reviewDate,
  isVerifiedCustomer = false,
  beforePhoto,
  afterPhoto,
  helpfulCount,
  style,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <View
      className="bg-white rounded-lg p-4 mb-3 border border-gray-100 shadow-sm"
      style={style}
    >
      {/* Review Header */}
      <View className="flex-row items-center mb-3">
        {customerAvatar ? (
          <Image
            source={{ uri: customerAvatar }}
            className="w-10 h-10 rounded-full border border-gray-200"
            accessibilityLabel={`${customerName}'s avatar`}
          />
        ) : (
          <View className="w-10 h-10 rounded-full bg-primary-100 items-center justify-center">
            <Text className="text-primary-600 font-medium text-lg">
              {customerName.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        
        <View className="flex-1 ml-3">
          <View className="flex-row items-center">
            <Text className="font-heading font-medium text-gray-900">
              {customerName}
            </Text>
            {isVerifiedCustomer && (
              <View className="ml-2 bg-trust-500 rounded-full w-4 h-4 items-center justify-center">
                <Text className="text-white text-xs">✓</Text>
              </View>
            )}
          </View>
          
          <View className="flex-row items-center mt-1">
            <StarRating rating={rating} size="sm" />
            <Text className="ml-2 text-sm text-gray-500">
              • {jobType}
            </Text>
          </View>
        </View>
        
        <Text className="text-sm text-gray-500">
          {formatDate(reviewDate)}
        </Text>
      </View>

      {/* Review Content */}
      <Text className="text-gray-700 leading-6 mb-3">
        {reviewText}
      </Text>

      {/* Before/After Photos */}
      {(beforePhoto || afterPhoto) && (
        <View className="mb-3">
          <Text className="text-sm font-medium text-gray-700 mb-2">
            Work Photos:
          </Text>
          <View className="flex-row">
            {beforePhoto && (
              <View className="mr-3">
                <Text className="text-xs text-gray-500 mb-1">Before</Text>
                <Image
                  source={{ uri: beforePhoto }}
                  className="w-20 h-20 rounded-lg border border-gray-200"
                  accessibilityLabel="Before work photo"
                />
              </View>
            )}
            {afterPhoto && (
              <View>
                <Text className="text-xs text-gray-500 mb-1">After</Text>
                <Image
                  source={{ uri: afterPhoto }}
                  className="w-20 h-20 rounded-lg border border-gray-200"
                  accessibilityLabel="After work photo"
                />
              </View>
            )}
          </View>
        </View>
      )}

      {/* Review Footer */}
      {helpfulCount !== undefined && helpfulCount > 0 && (
        <View className="pt-3 border-t border-gray-100">
          <Text className="text-sm text-gray-500">
            {helpfulCount} people found this helpful
          </Text>
        </View>
      )}
    </View>
  );
};

export default ReviewCard;
