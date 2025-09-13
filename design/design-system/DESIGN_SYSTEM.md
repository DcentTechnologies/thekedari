# Thekedari Design System

## 🎨 **Design System Overview**

**Framework**: NativeBase + NativeWind (Tailwind CSS)  
**Philosophy**: Trust-first, culturally adapted, accessible design  
**Target**: Indian market with global scalability

## 🌈 **Color Palette**

### **Primary Colors**
```typescript
// Trust & Growth (Primary Brand)
emerald: {
  50: '#ecfdf5',   // Light backgrounds
  100: '#d1fae5',  // Subtle accents
  500: '#10b981',  // Primary buttons, links
  600: '#059669',  // Hover states
  700: '#047857',  // Active states
  900: '#064e3b'   // Dark text
}

// Professional & Reliable (Secondary)
blue: {
  50: '#eff6ff',   // Information backgrounds
  100: '#dbeafe',  // Light accents
  500: '#3b82f6',  // Secondary buttons
  600: '#2563eb',  // Links, accents
  700: '#1d4ed8',  // Active states
  900: '#1e3a8a'   // Dark text
}

// Energy & Action (Accent)
orange: {
  50: '#fff7ed',   // Warning backgrounds
  100: '#ffedd5',  // Subtle warnings
  500: '#f97316',  // Emergency, urgent actions
  600: '#ea580c',  // Hover states
  700: '#c2410c',  // Active states
  900: '#9a3412'   // Dark text
}
```

### **Neutral Colors**
```typescript
gray: {
  50: '#f9fafb',   // Page backgrounds
  100: '#f3f4f6',  // Card backgrounds
  200: '#e5e7eb',  // Borders, dividers
  300: '#d1d5db',  // Input borders
  400: '#9ca3af',  // Placeholder text
  500: '#6b7280',  // Secondary text
  600: '#4b5563',  // Body text
  700: '#374151',  // Headings
  800: '#1f2937',  // Dark headings
  900: '#111827'   // Primary text
}
```

### **Semantic Colors**
```typescript
// Success States
success: {
  light: '#d1fae5', // emerald.100
  main: '#10b981',  // emerald.500
  dark: '#059669'   // emerald.600
}

// Error States
error: {
  light: '#fee2e2', // red.100
  main: '#ef4444',  // red.500
  dark: '#dc2626'   // red.600
}

// Warning States
warning: {
  light: '#fef3c7', // amber.100
  main: '#f59e0b',  // amber.500
  dark: '#d97706'   // amber.600
}

// Information States
info: {
  light: '#dbeafe', // blue.100
  main: '#3b82f6', // blue.500
  dark: '#2563eb'  // blue.600
}
```

## 📱 **Typography System**

### **Font Families**
```typescript
fonts: {
  heading: 'Poppins',    // Modern, friendly headings
  body: 'Inter',         // Readable body text
  mono: 'JetBrains Mono' // Code, technical content
}

// Font Weights
fontWeights: {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800
}
```

### **Typography Scale**
```typescript
// Display Text (Hero sections)
'display-2xl': { fontSize: '72px', lineHeight: '90px', fontWeight: 800 },
'display-xl':  { fontSize: '60px', lineHeight: '72px', fontWeight: 800 },
'display-lg':  { fontSize: '48px', lineHeight: '60px', fontWeight: 700 },
'display-md':  { fontSize: '36px', lineHeight: '44px', fontWeight: 700 },
'display-sm':  { fontSize: '30px', lineHeight: '38px', fontWeight: 600 },

// Headings
'heading-xl':  { fontSize: '28px', lineHeight: '36px', fontWeight: 600 },
'heading-lg':  { fontSize: '24px', lineHeight: '32px', fontWeight: 600 },
'heading-md':  { fontSize: '20px', lineHeight: '28px', fontWeight: 600 },
'heading-sm':  { fontSize: '18px', lineHeight: '26px', fontWeight: 600 },
'heading-xs':  { fontSize: '16px', lineHeight: '24px', fontWeight: 600 },

// Body Text
'body-xl':     { fontSize: '20px', lineHeight: '30px', fontWeight: 400 },
'body-lg':     { fontSize: '18px', lineHeight: '28px', fontWeight: 400 },
'body-md':     { fontSize: '16px', lineHeight: '24px', fontWeight: 400 },
'body-sm':     { fontSize: '14px', lineHeight: '20px', fontWeight: 400 },
'body-xs':     { fontSize: '12px', lineHeight: '18px', fontWeight: 400 },

// Labels & Captions
'label-lg':    { fontSize: '16px', lineHeight: '24px', fontWeight: 500 },
'label-md':    { fontSize: '14px', lineHeight: '20px', fontWeight: 500 },
'label-sm':    { fontSize: '12px', lineHeight: '18px', fontWeight: 500 },
'label-xs':    { fontSize: '11px', lineHeight: '16px', fontWeight: 500 },

// Captions
'caption-lg':  { fontSize: '14px', lineHeight: '20px', fontWeight: 400 },
'caption-md':  { fontSize: '12px', lineHeight: '18px', fontWeight: 400 },
'caption-sm':  { fontSize: '11px', lineHeight: '16px', fontWeight: 400 }
```

## 📏 **Spacing System**

### **Base Spacing Scale (4px base unit)**
```typescript
space: {
  px: '1px',
  0: '0px',
  0.5: '2px',   // 0.5 * 4
  1: '4px',     // 1 * 4
  1.5: '6px',   // 1.5 * 4
  2: '8px',     // 2 * 4
  2.5: '10px',  // 2.5 * 4
  3: '12px',    // 3 * 4
  3.5: '14px',  // 3.5 * 4
  4: '16px',    // 4 * 4
  5: '20px',    // 5 * 4
  6: '24px',    // 6 * 4
  7: '28px',    // 7 * 4
  8: '32px',    // 8 * 4
  9: '36px',    // 9 * 4
  10: '40px',   // 10 * 4
  11: '44px',   // 11 * 4
  12: '48px',   // 12 * 4
  14: '56px',   // 14 * 4
  16: '64px',   // 16 * 4
  20: '80px',   // 20 * 4
  24: '96px',   // 24 * 4
  28: '112px',  // 28 * 4
  32: '128px',  // 32 * 4
  36: '144px',  // 36 * 4
  40: '160px',  // 40 * 4
  44: '176px',  // 44 * 4
  48: '192px',  // 48 * 4
  52: '208px',  // 52 * 4
  56: '224px',  // 56 * 4
  60: '240px',  // 60 * 4
  64: '256px',  // 64 * 4
  72: '288px',  // 72 * 4
  80: '320px',  // 80 * 4
  96: '384px'   // 96 * 4
}
```

### **Semantic Spacing**
```typescript
// Component spacing
componentPadding: {
  xs: '8px',   // space-2
  sm: '12px',  // space-3
  md: '16px',  // space-4
  lg: '24px',  // space-6
  xl: '32px'   // space-8
}

// Layout spacing
layoutSpacing: {
  tight: '12px',   // space-3
  normal: '16px',  // space-4
  relaxed: '24px', // space-6
  loose: '32px'    // space-8
}
```

## 🔄 **Border Radius System**

```typescript
borderRadius: {
  none: '0px',
  sm: '4px',     // Small elements
  md: '8px',     // Default cards, buttons
  lg: '12px',    // Large cards
  xl: '16px',    // Hero cards, modals
  '2xl': '20px', // Special containers
  '3xl': '24px', // Large sections
  full: '9999px' // Pills, avatars
}

// Semantic radius
componentRadius: {
  button: '12px',   // borderRadius.lg
  card: '16px',     // borderRadius.xl
  input: '8px',     // borderRadius.md
  avatar: '9999px', // borderRadius.full
  badge: '6px'      // Custom small radius
}
```

## 🌗 **Shadows & Elevation**

```typescript
boxShadow: {
  xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)'
}

// Component elevation
elevation: {
  card: 'shadow-md',      // boxShadow.md
  button: 'shadow-sm',    // boxShadow.sm
  modal: 'shadow-2xl',    // boxShadow.2xl
  dropdown: 'shadow-lg',  // boxShadow.lg
  floating: 'shadow-xl'   // boxShadow.xl
}
```

## 🧩 **Component Library**

### **Button Components**

#### **Primary Button**
```typescript
<Button
  bg="emerald.500"
  _hover={{ bg: "emerald.600" }}
  _pressed={{ bg: "emerald.700" }}
  borderRadius="lg"
  py="3"
  px="6"
  shadow="sm"
  _text={{
    color: "white",
    fontWeight: "semibold",
    fontSize: "md"
  }}
>
  Book Now
</Button>

// NativeWind equivalent
className="bg-emerald-500 active:bg-emerald-700 rounded-lg py-3 px-6 shadow-sm"
```

#### **Secondary Button**
```typescript
<Button
  bg="gray.100"
  borderWidth="1"
  borderColor="gray.300"
  _hover={{ bg: "gray.200" }}
  _pressed={{ bg: "gray.300" }}
  borderRadius="lg"
  py="3"
  px="6"
  _text={{
    color: "gray.700",
    fontWeight: "semibold",
    fontSize: "md"
  }}
>
  Cancel
</Button>
```

#### **Icon Button**
```typescript
<IconButton
  icon={<PhoneIcon />}
  bg="blue.500"
  borderRadius="full"
  size="lg"
  _hover={{ bg: "blue.600" }}
  _pressed={{ bg: "blue.700" }}
/>
```

### **Card Components**

#### **Worker Card**
```typescript
<Box
  bg="white"
  borderRadius="xl"
  shadow="md"
  p="4"
  mb="4"
  borderWidth="1"
  borderColor="gray.200"
>
  {/* Card content */}
</Box>
```

#### **Service Category Card**
```typescript
<Pressable
  bg="white"
  borderRadius="lg"
  shadow="sm"
  p="6"
  borderWidth="2"
  borderColor="transparent"
  _pressed={{
    borderColor: "emerald.500",
    bg: "emerald.50"
  }}
>
  {/* Service content */}
</Pressable>
```

### **Input Components**

#### **Text Input**
```typescript
<FormControl>
  <FormControl.Label
    _text={{
      fontSize: "sm",
      fontWeight: "medium",
      color: "gray.700"
    }}
  >
    Description
  </FormControl.Label>
  <TextArea
    placeholder="Describe the problem..."
    borderColor="gray.300"
    borderRadius="md"
    _focus={{
      borderColor: "emerald.500",
      bg: "white"
    }}
    fontSize="md"
    py="3"
    px="4"
  />
</FormControl>
```

#### **Search Input**
```typescript
<Input
  placeholder="Search services..."
  bg="gray.50"
  borderColor="gray.200"
  borderRadius="full"
  py="3"
  px="4"
  _focus={{
    bg: "white",
    borderColor: "emerald.500"
  }}
  InputLeftElement={
    <Icon as={SearchIcon} ml="3" color="gray.400" />
  }
/>
```

### **Navigation Components**

#### **Bottom Tab Navigation**
```typescript
<Box
  bg="white"
  borderTopWidth="1"
  borderTopColor="gray.200"
  safeAreaBottom
>
  <HStack justifyContent="space-around" py="2">
    {tabs.map((tab) => (
      <Pressable
        key={tab.key}
        onPress={() => navigate(tab.route)}
        py="2"
        px="4"
        borderRadius="md"
        _pressed={{ bg: "gray.100" }}
      >
        <VStack alignItems="center" space="1">
          <Icon
            as={tab.icon}
            size="6"
            color={isActive ? "emerald.500" : "gray.400"}
          />
          <Text
            fontSize="xs"
            fontWeight="medium"
            color={isActive ? "emerald.600" : "gray.500"}
          >
            {tab.label}
          </Text>
        </VStack>
      </Pressable>
    ))}
  </HStack>
</Box>
```

### **Feedback Components**

#### **Rating Component**
```typescript
<HStack space="1" alignItems="center">
  {[1, 2, 3, 4, 5].map((star) => (
    <Pressable
      key={star}
      onPress={() => setRating(star)}
    >
      <Icon
        as={StarIcon}
        size="6"
        color={star <= rating ? "amber.400" : "gray.300"}
      />
    </Pressable>
  ))}
  <Text ml="2" fontSize="sm" color="gray.600">
    {rating}/5
  </Text>
</HStack>
```

#### **Badge Component**
```typescript
<Badge
  bg="emerald.100"
  borderRadius="md"
  px="2"
  py="1"
  _text={{
    color: "emerald.700",
    fontSize: "xs",
    fontWeight: "medium"
  }}
>
  Verified
</Badge>
```

## 📱 **Responsive Design System**

### **Breakpoints**
```typescript
breakpoints: {
  base: 0,     // 0px and up
  sm: 480,     // 480px and up
  md: 768,     // 768px and up (tablets)
  lg: 992,     // 992px and up (desktop)
  xl: 1280     // 1280px and up (large desktop)
}
```

### **Responsive Utilities**
```typescript
// Grid system
<SimpleGrid
  columns={{ base: 1, sm: 2, md: 3 }}
  spacing="4"
>
  {/* Grid items */}
</SimpleGrid>

// Responsive padding
<Box
  px={{ base: "4", md: "8" }}
  py={{ base: "6", md: "12" }}
>
  {/* Content */}
</Box>

// Responsive text
<Text
  fontSize={{ base: "md", md: "lg", lg: "xl" }}
  lineHeight={{ base: "6", md: "7", lg: "8" }}
>
  Responsive text
</Text>
```

## ♿ **Accessibility Guidelines**

### **Color Accessibility**
```typescript
// Minimum contrast ratios (WCAG AA)
colorContrast: {
  normal: 4.5,    // Normal text
  large: 3.0,     // Large text (18px+ or 14px+ bold)
  ui: 3.0         // UI components
}

// High contrast mode
highContrast: {
  background: '#000000',
  text: '#ffffff',
  primary: '#00ff00',
  secondary: '#ffff00',
  error: '#ff0000'
}
```

### **Touch Targets**
```typescript
touchTarget: {
  minimum: '44px',    // Minimum tap target size
  comfortable: '48px', // Comfortable tap target
  spacing: '8px'      // Minimum spacing between targets
}
```

### **Screen Reader Support**
```typescript
// Accessibility props for components
<Pressable
  accessibilityRole="button"
  accessibilityLabel="Book plumber service"
  accessibilityHint="Opens booking form for plumber services"
>
  <Text>Book Plumber</Text>
</Pressable>

// Form accessibility
<FormControl isRequired isInvalid={errors.email}>
  <FormControl.Label>Email Address</FormControl.Label>
  <Input
    accessibilityLabel="Email address input"
    placeholder="Enter your email"
  />
  <FormControl.ErrorMessage>
    Please enter a valid email address
  </FormControl.ErrorMessage>
</FormControl>
```

## 🎭 **Animation System**

### **Transition Timing**
```typescript
transitions: {
  fast: '150ms',
  normal: '250ms',
  slow: '350ms',
  slower: '500ms'
}

// Easing functions
easing: {
  ease: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)'
}
```

### **Common Animations**
```typescript
// Button press animation
<Pressable
  _pressed={{
    scale: 0.95,
    opacity: 0.8
  }}
  transition={{ duration: 150 }}
>
  {/* Button content */}
</Pressable>

// Card hover animation
<Pressable
  _hover={{
    scale: 1.02,
    shadow: "lg"
  }}
  transition={{ duration: 200 }}
>
  {/* Card content */}
</Pressable>
```

## 📐 **Layout Patterns**

### **Common Layout Components**
```typescript
// Page container
<ScrollView
  bg="gray.50"
  flex={1}
  contentContainerStyle={{ paddingBottom: 20 }}
>
  <SafeAreaView>
    {/* Page content */}
  </SafeAreaView>
</ScrollView>

// Card grid
<VStack space="4" p="4">
  {items.map((item) => (
    <Card key={item.id} />
  ))}
</VStack>

// Form layout
<VStack space="6" p="4">
  <FormControl>
    {/* Form field */}
  </FormControl>
</VStack>
```

---

**Document Version**: 1.0  
**Created**: September 6, 2025  
**Framework**: NativeBase + NativeWind  
**Accessibility**: WCAG 2.1 AA Compliant
