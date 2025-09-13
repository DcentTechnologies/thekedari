# Thekedari Accessibility Guide

## ♿ **Accessibility Overview**

**Standard**: WCAG 2.1 AA Compliance  
**Framework**: React Native Accessibility API + NativeBase  
**Target**: Inclusive design for users with diverse abilities  
**Testing**: Automated + Manual accessibility testing

## 🎯 **Accessibility Principles**

### **1. Perceivable**
- Text alternatives for images and icons
- Captions and alternatives for multimedia
- Content can be presented in different ways without losing meaning
- Sufficient color contrast ratios

### **2. Operable**
- All functionality available via keyboard
- Users have enough time to read content
- Content doesn't cause seizures or physical reactions
- Users can navigate and find content

### **3. Understandable**
- Text is readable and understandable
- Content appears and operates predictably
- Users are helped to avoid and correct mistakes

### **4. Robust**
- Content can be interpreted by assistive technologies
- Compatible with current and future accessibility tools

## 🌈 **Color & Contrast Accessibility**

### **WCAG Contrast Requirements**
```typescript
// Minimum contrast ratios
contrastRatios: {
  normalText: 4.5,        // 14px and above
  largeText: 3.0,         // 18px+ or 14px+ bold
  uiComponents: 3.0,      // Buttons, form controls
  graphicalObjects: 3.0   // Charts, icons, graphics
}

// Color palette with accessibility
accessibleColors: {
  // Primary text on white background
  'gray.800': '#1f2937',  // Contrast ratio: 12.6:1 ✅
  'gray.700': '#374151',  // Contrast ratio: 9.2:1 ✅
  'gray.600': '#4b5563',  // Contrast ratio: 7.0:1 ✅
  
  // Secondary text on white background
  'gray.500': '#6b7280',  // Contrast ratio: 4.6:1 ✅
  'gray.400': '#9ca3af',  // Contrast ratio: 2.8:1 ❌ (Large text only)
  
  // Primary brand colors on white
  'emerald.600': '#059669', // Contrast ratio: 4.8:1 ✅
  'emerald.500': '#10b981', // Contrast ratio: 3.9:1 ❌ (Large text only)
  
  // Error states
  'red.600': '#dc2626',    // Contrast ratio: 5.9:1 ✅
  'red.500': '#ef4444',    // Contrast ratio: 4.3:1 ❌ (Large text only)
}
```

### **High Contrast Mode Support**
```typescript
// High contrast theme for accessibility
highContrastTheme: {
  background: '#000000',
  text: '#ffffff',
  primary: '#00ff00',
  secondary: '#ffff00',
  error: '#ff0000',
  warning: '#ff8800',
  success: '#00ff00',
  info: '#0088ff'
}

// Implementation
const useHighContrast = () => {
  const [isHighContrast, setIsHighContrast] = useState(false);
  
  useEffect(() => {
    // Check system preference
    AccessibilityInfo.isHighTextContrastEnabled().then(setIsHighContrast);
    
    // Listen for changes
    const subscription = AccessibilityInfo.addEventListener(
      'highTextContrastDidChange',
      setIsHighContrast
    );
    
    return () => subscription?.remove();
  }, []);
  
  return isHighContrast;
};
```

### **Color-blind Friendly Design**
```typescript
// Never rely solely on color to convey information
// Always include text labels, icons, or patterns

// Good examples:
errorField: {
  borderColor: 'red.500',
  backgroundColor: 'red.50',
  // ✅ Also includes error icon and text
  leftElement: <ErrorIcon />,
  helperText: 'This field is required'
}

successMessage: {
  backgroundColor: 'green.50',
  borderColor: 'green.500',
  // ✅ Includes checkmark icon
  leftElement: <CheckIcon />,
  text: 'Payment successful'
}

// Status indicators with patterns
jobStatus: {
  pending: { color: 'orange.600', icon: 'clock', pattern: 'dashed' },
  confirmed: { color: 'green.600', icon: 'check', pattern: 'solid' },
  cancelled: { color: 'red.600', icon: 'x', pattern: 'dotted' }
}
```

## 📱 **Touch & Motor Accessibility**

### **Touch Target Sizes**
```typescript
// Minimum touch target sizes (WCAG AAA)
touchTargets: {
  minimum: 44,        // 44x44pt minimum
  comfortable: 48,    // 48x48pt recommended
  spacing: 8         // 8pt minimum between targets
}

// Implementation
const AccessibleTouchTarget: React.FC = ({ children, onPress, accessibilityLabel }) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      // Ensure minimum touch target
      minH="44px"
      minW="44px"
      // Add visual feedback
      _pressed={{ opacity: 0.7 }}
      // Center content
      justifyContent="center"
      alignItems="center"
    >
      {children}
    </Pressable>
  );
};
```

### **Gesture Alternatives**
```typescript
// Provide alternatives to complex gestures
const AccessibleSwipeCard: React.FC = ({ onSwipeLeft, onSwipeRight }) => {
  return (
    <Box>
      {/* Card content */}
      <CardContent />
      
      {/* Alternative buttons for swipe actions */}
      <HStack space="2" mt="3">
        <Button
          leftIcon={<ArrowLeftIcon />}
          onPress={onSwipeLeft}
          accessibilityLabel="Reject this option"
          variant="outline"
          size="sm"
        >
          Reject
        </Button>
        <Button
          rightIcon={<ArrowRightIcon />}
          onPress={onSwipeRight}
          accessibilityLabel="Accept this option"
          size="sm"
        >
          Accept
        </Button>
      </HStack>
    </Box>
  );
};

// Timeout extensions for users who need more time
const ExtendedTimeout: React.FC = ({ onTimeout, duration = 30000 }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isExtended, setIsExtended] = useState(false);
  
  const extendTimeout = () => {
    setTimeLeft(timeLeft + 30000); // Add 30 seconds
    setIsExtended(true);
    // Announce to screen reader
    AccessibilityInfo.announceForAccessibility(
      'Time extended by 30 seconds'
    );
  };
  
  return (
    <VStack space="2">
      <Text>Time remaining: {Math.ceil(timeLeft / 1000)} seconds</Text>
      <Button
        onPress={extendTimeout}
        accessibilityLabel="Extend time by 30 seconds"
        variant="outline"
      >
        Need More Time?
      </Button>
    </VStack>
  );
};
```

## 👁️ **Visual Accessibility**

### **Text Scaling Support**
```typescript
// Support for system text scaling (up to 200%)
const ScalableText: React.FC<TextProps> = ({ children, fontSize, ...props }) => {
  const [fontScale, setFontScale] = useState(1);
  
  useEffect(() => {
    // Get current font scale
    PixelRatio.getFontScale().then(setFontScale);
    
    // Listen for font scale changes
    const subscription = Dimensions.addEventListener('change', () => {
      PixelRatio.getFontScale().then(setFontScale);
    });
    
    return () => subscription?.remove();
  }, []);
  
  // Calculate scaled font size
  const scaledFontSize = typeof fontSize === 'number' 
    ? fontSize * Math.min(fontScale, 2.0) // Cap at 2x for layout integrity
    : fontSize;
  
  return (
    <Text
      fontSize={scaledFontSize}
      {...props}
      // Ensure text remains readable
      adjustsFontSizeToFit={false}
      allowFontScaling={true}
    >
      {children}
    </Text>
  );
};

// Responsive text sizing
const ResponsiveText: React.FC = ({ children }) => {
  return (
    <Text
      fontSize={{
        base: 'md',    // 16px
        sm: 'lg',      // 18px for better readability on larger screens
        md: 'xl'       // 20px for tablets
      }}
      lineHeight={{
        base: '6',     // 24px
        sm: '7',       // 28px
        md: '8'        // 32px
      }}
    >
      {children}
    </Text>
  );
};
```

### **Screen Reader Support**
```typescript
// Comprehensive screen reader implementation
const AccessibleWorkerCard: React.FC<WorkerCardProps> = ({ worker, bid }) => {
  // Compose comprehensive accessibility label
  const accessibilityLabel = `
    ${worker.name}, ${worker.rating} star rating, 
    ${worker.reviewCount} reviews, ${worker.experience} years experience,
    ${worker.isVerified ? 'verified worker' : 'unverified worker'},
    bid amount ${bid.amount} rupees,
    available ${bid.availability}
  `.replace(/\s+/g, ' ').trim();
  
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint="Double tap to view worker details and select"
      // Group related content
      accessible={true}
      accessibilityElementsHidden={false}
    >
      <Box>
        {/* Worker avatar - decorative only */}
        <Avatar
          source={{ uri: worker.profilePhoto }}
          accessibilityElementsHidden={true} // Skip for screen reader
        />
        
        {/* Worker name - important */}
        <Text
          accessibilityRole="header"
          accessibilityLevel={3}
        >
          {worker.name}
        </Text>
        
        {/* Rating - provide context */}
        <HStack
          accessibilityRole="text"
          accessibilityLabel={`Rating: ${worker.rating} out of 5 stars`}
        >
          <StarRating rating={worker.rating} />
        </HStack>
        
        {/* Verification badge */}
        {worker.isVerified && (
          <Badge
            accessibilityLabel="Verified worker"
            accessibilityRole="text"
          >
            ✓ Verified
          </Badge>
        )}
        
        {/* Action buttons */}
        <HStack space="2">
          <Button
            accessibilityLabel={`Message ${worker.name}`}
            accessibilityHint="Opens chat with worker"
            onPress={() => openChat(worker.id)}
          >
            Message
          </Button>
          
          <Button
            accessibilityLabel={`Call ${worker.name}`}
            accessibilityHint="Makes phone call to worker"
            onPress={() => makeCall(worker.phone)}
          >
            Call
          </Button>
          
          <Button
            accessibilityLabel={`Select ${worker.name} for this job`}
            accessibilityHint="Confirms worker selection"
            onPress={() => selectWorker(worker.id)}
          >
            Select
          </Button>
        </HStack>
      </Box>
    </Pressable>
  );
};

// Live region announcements for dynamic content
const LiveAnnouncements: React.FC = () => {
  const announceToScreenReader = (message: string) => {
    AccessibilityInfo.announceForAccessibility(message);
  };
  
  // Example usage
  const handleJobStatusUpdate = (status: string) => {
    switch (status) {
      case 'confirmed':
        announceToScreenReader('Job confirmed. Worker is on the way.');
        break;
      case 'completed':
        announceToScreenReader('Job completed successfully. Please rate your experience.');
        break;
      case 'cancelled':
        announceToScreenReader('Job has been cancelled.');
        break;
    }
  };
  
  return null; // This is a utility component
};
```

## ⌨️ **Keyboard Navigation**

### **Focus Management**
```typescript
// Proper focus management for modals and overlays
const AccessibleModal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  const initialFocusRef = useRef<any>();
  const finalFocusRef = useRef<any>();
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      initialFocusRef={initialFocusRef}
      finalFocusRef={finalFocusRef}
      // Trap focus within modal
      trapFocus={true}
      // Close on escape key
      closeOnOverlayClick={true}
    >
      <Modal.Content>
        <Modal.Header>
          <Text ref={initialFocusRef}>Modal Title</Text>
        </Modal.Header>
        <Modal.Body>
          {children}
        </Modal.Body>
        <Modal.Footer>
          <Button onPress={onClose}>Close</Button>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
};

// Skip navigation links
const SkipNavigation: React.FC = () => {
  return (
    <VStack
      position="absolute"
      top="-40px"
      left="0"
      _focus={{ top: "0" }}
      zIndex={1000}
    >
      <Button
        variant="link"
        onPress={() => {
          // Focus main content
          const mainContent = document.getElementById('main-content');
          mainContent?.focus();
        }}
        accessibilityLabel="Skip to main content"
      >
        Skip to main content
      </Button>
    </VStack>
  );
};
```

### **Tab Order & Focus Indicators**
```typescript
// Custom focus indicator component
const FocusableElement: React.FC<PressableProps> = ({ children, ...props }) => {
  return (
    <Pressable
      {...props}
      // Clear focus indicator
      _focus={{
        borderWidth: '2px',
        borderColor: 'blue.500',
        borderRadius: 'md',
        shadow: 'outline'
      }}
      // Ensure proper tab order
      tabIndex={0}
    >
      {children}
    </Pressable>
  );
};

// Logical tab order for complex layouts
const JobDetailsForm: React.FC = () => {
  return (
    <VStack space="4">
      {/* Tab order: 1 */}
      <FormControl>
        <FormControl.Label>Service Location</FormControl.Label>
        <Input tabIndex={1} placeholder="Enter address" />
      </FormControl>
      
      {/* Tab order: 2 */}
      <FormControl>
        <FormControl.Label>Problem Description</FormControl.Label>
        <TextArea tabIndex={2} placeholder="Describe the issue" />
      </FormControl>
      
      {/* Tab order: 3 */}
      <FormControl>
        <FormControl.Label>Urgency</FormControl.Label>
        <Radio.Group tabIndex={3}>
          <Radio value="emergency">Emergency</Radio>
          <Radio value="today">Today</Radio>
          <Radio value="tomorrow">Tomorrow</Radio>
        </Radio.Group>
      </FormControl>
      
      {/* Tab order: 4 */}
      <Button tabIndex={4}>Continue</Button>
    </VStack>
  );
};
```

## 🔊 **Audio & Multimedia Accessibility**

### **Alternative Text for Images**
```typescript
// Comprehensive alt text for different image types
const AccessibleImage: React.FC<{
  source: ImageSource;
  type: 'avatar' | 'portfolio' | 'before-after' | 'decorative';
  context?: string;
}> = ({ source, type, context }) => {
  const getAltText = () => {
    switch (type) {
      case 'avatar':
        return `Profile photo of ${context || 'user'}`;
      case 'portfolio':
        return `Work portfolio photo showing ${context || 'completed project'}`;
      case 'before-after':
        return `${context || 'Before and after'} comparison photo`;
      case 'decorative':
        return ''; // Empty alt for decorative images
      default:
        return 'Image';
    }
  };
  
  return (
    <Image
      source={source}
      alt={getAltText()}
      // Hide decorative images from screen readers
      accessibilityElementsHidden={type === 'decorative'}
    />
  );
};

// Icons with proper labeling
const AccessibleIcon: React.FC<{
  icon: React.ComponentType;
  label: string;
  isDecorative?: boolean;
}> = ({ icon: IconComponent, label, isDecorative = false }) => {
  return (
    <Box
      accessibilityLabel={isDecorative ? undefined : label}
      accessibilityRole={isDecorative ? 'none' : 'image'}
    >
      <IconComponent />
    </Box>
  );
};
```

### **Audio Feedback & Notifications**
```typescript
// Haptic feedback for important actions
const HapticButton: React.FC<ButtonProps> = ({ onPress, children, ...props }) => {
  const handlePress = () => {
    // Provide haptic feedback
    if (Platform.OS === 'ios') {
      const impact = require('react-native-haptic-feedback');
      impact.trigger('impactMedium');
    } else {
      // Android vibration
      Vibration.vibrate(50);
    }
    onPress?.();
  };
  
  return (
    <Button onPress={handlePress} {...props}>
      {children}
    </Button>
  );
};

// Audio cues for status changes
const AudioNotification: React.FC = () => {
  const playStatusSound = (status: 'success' | 'error' | 'warning') => {
    // Only if user has audio enabled
    AccessibilityInfo.isReduceMotionEnabled().then(isReduceMotion => {
      if (!isReduceMotion) {
        // Play appropriate sound
        const soundMap = {
          success: 'success.mp3',
          error: 'error.mp3',
          warning: 'warning.mp3'
        };
        
        // Use react-native-sound or similar library
        // playSound(soundMap[status]);
      }
    });
  };
  
  return null;
};
```

## 🧪 **Accessibility Testing**

### **Automated Testing Setup**
```typescript
// Jest accessibility tests
import { render } from '@testing-library/react-native';
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

describe('WorkerCard Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(
      <WorkerCard worker={mockWorker} bid={mockBid} />
    );
    
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
  
  it('should have proper ARIA labels', () => {
    const { getByLabelText } = render(
      <WorkerCard worker={mockWorker} bid={mockBid} />
    );
    
    expect(getByLabelText(/message.*worker/i)).toBeTruthy();
    expect(getByLabelText(/call.*worker/i)).toBeTruthy();
    expect(getByLabelText(/select.*worker/i)).toBeTruthy();
  });
  
  it('should support keyboard navigation', () => {
    const { getByRole } = render(
      <WorkerCard worker={mockWorker} bid={mockBid} />
    );
    
    const buttons = getAllByRole('button');
    buttons.forEach(button => {
      expect(button).toHaveProp('tabIndex', 0);
    });
  });
});

// Screen reader testing helpers
const testScreenReaderOutput = (component: React.ReactElement) => {
  const { UNSAFE_getAllByType } = render(component);
  
  // Check all text elements have accessible content
  const textElements = UNSAFE_getAllByType(Text);
  textElements.forEach(element => {
    const accessibleText = element.props.accessibilityLabel || 
                          element.props.children;
    expect(accessibleText).toBeTruthy();
  });
};
```

### **Manual Testing Checklist**
```typescript
// Accessibility testing checklist
const accessibilityChecklist = {
  visualAccessibility: [
    '✓ Text contrast ratio meets WCAG AA (4.5:1)',
    '✓ Text remains readable at 200% zoom',
    '✓ Color is not the only way to convey information',
    '✓ Focus indicators are clearly visible',
    '✓ Images have appropriate alt text'
  ],
  
  motorAccessibility: [
    '✓ All touch targets are at least 44x44pt',
    '✓ Touch targets have adequate spacing (8pt)',
    '✓ Complex gestures have alternative input methods',
    '✓ Auto-advancing content can be paused/stopped',
    '✓ Timeouts can be extended'
  ],
  
  cognitiveAccessibility: [
    '✓ Error messages are clear and helpful',
    '✓ Forms have clear labels and instructions',
    '✓ Navigation is consistent throughout app',
    '✓ Important actions require confirmation',
    '✓ Progress indicators show current status'
  ],
  
  screenReaderAccessibility: [
    '✓ All interactive elements have labels',
    '✓ Headings are properly structured (h1, h2, h3)',
    '✓ Form controls are properly labeled',
    '✓ Dynamic content updates are announced',
    '✓ Modal focus management works correctly'
  ]
};
```

### **User Testing with Assistive Technologies**
```typescript
// Real user testing scenarios
const assistiveTechnologyTests = {
  screenReaderUsers: [
    'Complete full booking flow using VoiceOver/TalkBack',
    'Navigate worker selection using only screen reader',
    'Review and submit payment information',
    'Access help and support features',
    'Manage profile and settings'
  ],
  
  motorImpairedUsers: [
    'Complete booking using only external keyboard',
    'Navigate using switch controls',
    'Use voice control features',
    'Test with head-tracking devices',
    'Verify with limited dexterity simulation'
  ],
  
  cognitiveAccessibilityUsers: [
    'Test with users who have dyslexia',
    'Verify with attention deficit disorders',
    'Test with memory impairment simulation',
    'Validate with autism spectrum users',
    'Check with anxiety disorder considerations'
  ]
};
```

## 📊 **Accessibility Metrics & Monitoring**

### **Key Performance Indicators**
```typescript
accessibilityKPIs: {
  automatedTestCoverage: '95%+ components tested',
  contrastCompliance: '100% WCAG AA compliance',
  screenReaderSuccess: '90%+ task completion rate',
  keyboardNavigation: '100% functionality accessible',
  userSatisfaction: '4.5+ rating from disabled users',
  errorRate: '<5% accessibility-related errors'
}

// Monitoring implementation
const AccessibilityMonitoring: React.FC = () => {
  useEffect(() => {
    // Track accessibility events
    const trackAccessibilityUsage = (event: string, data: any) => {
      analytics.track('accessibility_usage', {
        event,
        data,
        timestamp: new Date(),
        userAgent: navigator.userAgent
      });
    };
    
    // Monitor screen reader usage
    AccessibilityInfo.isScreenReaderEnabled().then(enabled => {
      if (enabled) {
        trackAccessibilityUsage('screen_reader_detected', { enabled });
      }
    });
    
    // Monitor font scaling
    PixelRatio.getFontScale().then(scale => {
      if (scale > 1.2) {
        trackAccessibilityUsage('large_text_detected', { scale });
      }
    });
    
    // Monitor high contrast mode
    AccessibilityInfo.isHighTextContrastEnabled().then(enabled => {
      if (enabled) {
        trackAccessibilityUsage('high_contrast_detected', { enabled });
      }
    });
  }, []);
  
  return null;
};
```

---

**Document Version**: 1.0  
**Created**: September 6, 2025  
**Standard**: WCAG 2.1 AA Compliant  
**Testing**: Automated + Manual + User Testing  
**Coverage**: Visual, Motor, Cognitive, Auditory Accessibility
