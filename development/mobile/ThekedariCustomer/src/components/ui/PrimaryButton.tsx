import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
// NativeWind v2+ uses className directly without styled wrapper

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  style,
  textStyle,
}) => {
  const getButtonStyles = () => {
    const baseStyles = 'rounded-lg flex-row items-center justify-center';
    
    // Size styles
    const sizeStyles = {
      sm: 'px-3 py-2',
      md: 'px-6 py-3',
      lg: 'px-8 py-4',
    };

    // Variant styles
    const variantStyles = {
      primary: disabled 
        ? 'bg-gray-300' 
        : 'bg-primary-500 active:bg-primary-600 shadow-sm',
      secondary: disabled
        ? 'bg-gray-300'
        : 'bg-secondary-500 active:bg-secondary-600 shadow-sm',
      outline: disabled
        ? 'border border-gray-300 bg-transparent'
        : 'border border-primary-500 bg-transparent active:bg-primary-50',
    };

    // Width styles
    const widthStyles = fullWidth ? 'w-full' : '';

    return `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyles}`;
  };

  const getTextStyles = () => {
    const baseStyles = 'font-medium text-center';
    
    // Size text styles
    const sizeTextStyles = {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    };

    // Variant text styles
    const variantTextStyles = {
      primary: disabled ? 'text-gray-500' : 'text-white',
      secondary: disabled ? 'text-gray-500' : 'text-white',
      outline: disabled ? 'text-gray-400' : 'text-primary-600',
    };

    return `${baseStyles} ${sizeTextStyles[size]} ${variantTextStyles[variant]}`;
  };

  return (
    <TouchableOpacity
      className={getButtonStyles()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={style}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || loading }}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' ? '#10b981' : '#ffffff'}
        />
      ) : (
        <Text className={getTextStyles()} style={textStyle}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default PrimaryButton;
