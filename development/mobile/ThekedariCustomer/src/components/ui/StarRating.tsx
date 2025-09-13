import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  ViewStyle,
} from 'react-native';
// NativeWind v2+ uses className directly





interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRatingPress?: (rating: number) => void;
  showRatingText?: boolean;
  style?: ViewStyle;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxStars = 5,
  size = 'md',
  interactive = false,
  onRatingPress,
  showRatingText = false,
  style,
}) => {
  const getSizeStyles = () => {
    const sizeStyles = {
      sm: 'text-sm',
      md: 'text-lg',
      lg: 'text-2xl',
    };
    return sizeStyles[size];
  };

  const renderStar = (starIndex: number) => {
    const isFilled = starIndex < rating;
    const isHalfFilled = starIndex < rating && starIndex + 1 > rating;

    const StarComponent = interactive ? TouchableOpacity : View;

    return (
      <StarComponent
        key={starIndex}
        onPress={interactive ? () => onRatingPress?.(starIndex + 1) : undefined}
        className="mr-1"
        accessibilityRole={interactive ? "button" : "text"}
        accessibilityLabel={
          interactive 
            ? `Rate ${starIndex + 1} star${starIndex === 0 ? '' : 's'}`
            : `${starIndex + 1} star`
        }
      >
        <Text
          className={`${getSizeStyles()} ${
            isFilled 
              ? 'text-yellow-400' 
              : isHalfFilled 
                ? 'text-yellow-300' 
                : 'text-gray-300'
          }`}
        >
          {isFilled ? '★' : isHalfFilled ? '☆' : '☆'}
        </Text>
      </StarComponent>
    );
  };

  return (
    <View className="flex-row items-center" style={style}>
      <View className="flex-row items-center">
        {Array.from({ length: maxStars }, (_, index) => renderStar(index))}
      </View>
      
      {showRatingText && (
        <Text className={`ml-2 ${getSizeStyles()} text-gray-700 font-medium`}>
          {rating.toFixed(1)}
        </Text>
      )}
    </View>
  );
};

export default StarRating;
