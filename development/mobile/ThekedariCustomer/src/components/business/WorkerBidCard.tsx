import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
// NativeWind v2+ uses className directly






interface WorkerBidCardProps {
  workerId: string;
  name: string;
  profileImage: string;
  rating: number;
  reviewCount: number;
  experienceYears: number;
  completedJobs: number;
  bidAmount: number;
  isVerified: boolean;
  availability: string;
  distance: string;
  portfolioImages: string[];
  recentReview: string;
  onPress: () => void;
  onMessagePress: () => void;
  style?: ViewStyle;
}

export const WorkerBidCard: React.FC<WorkerBidCardProps> = ({
  workerId,
  name,
  profileImage,
  rating,
  reviewCount,
  experienceYears,
  completedJobs,
  bidAmount,
  isVerified,
  availability,
  distance,
  portfolioImages,
  recentReview,
  onPress,
  onMessagePress,
  style,
}) => {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Text key={i} className="text-yellow-400">★</Text>);
    }

    if (hasHalfStar) {
      stars.push(<Text key="half" className="text-yellow-400">☆</Text>);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Text key={`empty-${i}`} className="text-gray-300">☆</Text>);
    }

    return stars;
  };

  return (
    <TouchableOpacity
      className="bg-white rounded-xl p-4 mb-4 shadow-md border border-gray-100"
      onPress={onPress}
      style={style}
      activeOpacity={0.95}
      accessibilityRole="button"
      accessibilityLabel={`Worker bid from ${name}`}
    >
      {/* Header - Worker Photo, Name, Verification */}
      <View className="flex-row items-center mb-3">
        <Image
          source={{ uri: profileImage }}
          className="w-16 h-16 rounded-full border-2 border-primary-100"
          accessibilityLabel={`${name}'s profile photo`}
        />
        
        <View className="flex-1 ml-3">
          <View className="flex-row items-center">
            <Text className="text-lg font-heading font-semibold text-gray-900">
              {name}
            </Text>
            {isVerified && (
              <View className="ml-2 bg-trust-500 rounded-full px-2 py-1">
                <Text className="text-xs font-medium text-white">
                  ✓ Verified
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Trust Indicators - Rating, Reviews, Experience */}
      <View className="flex-row items-center mb-3">
        <View className="flex-row items-center">
          {renderStars(rating)}
          <Text className="ml-2 text-sm font-medium text-gray-700">
            {rating.toFixed(1)}
          </Text>
          <Text className="ml-1 text-sm text-gray-500">
            ({reviewCount} reviews)
          </Text>
        </View>
      </View>

      {/* Experience & Completed Jobs */}
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
          <Text className="text-sm text-gray-600">
            🏆 {experienceYears} years exp
          </Text>
          <Text className="ml-4 text-sm text-gray-600">
            ✅ {completedJobs} jobs done
          </Text>
        </View>
      </View>

      {/* Bid Amount - Important but Secondary */}
      <View className="bg-primary-50 rounded-lg p-3 mb-3">
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-heading font-bold text-primary-700">
            ₹{bidAmount.toLocaleString()}
          </Text>
          <View className="flex-row items-center">
            <Text className="text-sm text-gray-600">
              ⏱️ {availability}
            </Text>
            <Text className="ml-3 text-sm text-gray-600">
              📍 {distance}
            </Text>
          </View>
        </View>
      </View>

      {/* Portfolio Preview */}
      {portfolioImages.length > 0 && (
        <View className="mb-3">
          <Text className="text-sm font-medium text-gray-700 mb-2">
            Recent Work:
          </Text>
          <View className="flex-row">
            {portfolioImages.slice(0, 3).map((image, index) => (
              <Image
                key={index}
                source={{ uri: image }}
                className="w-16 h-16 rounded-lg mr-2 border border-gray-200"
                accessibilityLabel={`Portfolio image ${index + 1}`}
              />
            ))}
            {portfolioImages.length > 3 && (
              <View className="w-16 h-16 rounded-lg bg-gray-100 items-center justify-center">
                <Text className="text-xs text-gray-600">
                  +{portfolioImages.length - 3}
                </Text>
              </View>
            )}
          </View>
        </View>
      )}

      {/* Recent Customer Review Quote */}
      {recentReview && (
        <View className="bg-gray-50 rounded-lg p-3 mb-3">
          <Text className="text-sm text-gray-700 italic">
            "{recentReview.length > 80 ? `${recentReview.substring(0, 80)}...` : recentReview}"
          </Text>
        </View>
      )}

      {/* Action Buttons */}
      <View className="flex-row items-center justify-between pt-3 border-t border-gray-100">
        <TouchableOpacity
          className="flex-1 bg-primary-500 rounded-lg py-3 mr-2"
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel="Select this worker"
        >
          <Text className="text-center text-white font-medium">
            Select Worker
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          className="bg-gray-100 rounded-lg px-4 py-3"
          onPress={onMessagePress}
          accessibilityRole="button"
          accessibilityLabel="Message worker"
        >
          <Text className="text-gray-700">💬</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default WorkerBidCard;
