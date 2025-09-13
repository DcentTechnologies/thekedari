# Thekedari - Development Setup Guide

## ✅ **Environment Verification**
Your development environment is already configured:
- **Java 17 JDK**: ✅ Version 17.0.12 installed
- **Android Studio**: ✅ Installed at `C:\Program Files\Android\Android Studio`
- **Android SDK**: ✅ Configured at `C:\Users\Wellness\AppData\Local\Android\Sdk`

## 🛠 **Additional Requirements**

### **Install Node.js & React Native CLI**
```bash
# 1. Install Node.js 18+ LTS from nodejs.org

# 2. Install React Native CLI globally
npm install -g @react-native-community/cli

# 3. Verify installations
node --version        # Should be 18+
npm --version
npx react-native --version
```

## 🚀 **Project Setup**

### **1. Create Project Structure**
```bash
# Create main project directory
mkdir thekedari-app
cd thekedari-app

# Create folder structure
mkdir mobile backend docs
```

### **2. Initialize React Native Apps**
```bash
cd mobile

# Create Customer App
npx react-native init ThekedariCustomer --template react-native-template-typescript

# Create Worker App
npx react-native init ThekedariWorker --template react-native-template-typescript
```

### **3. Install Core Dependencies**
```bash
# Navigate to each app and install dependencies
cd ThekedariCustomer

# State Management
npm install @reduxjs/toolkit react-redux

# Navigation
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context

# UI & Styling
npm install native-base react-native-svg
npm install nativewind tailwindcss

# Maps & Location
npm install react-native-maps react-native-geolocation-service

# Networking & Real-time
npm install axios socket.io-client

# Storage & Utilities
npm install @react-native-async-storage/async-storage
npm install react-native-vector-icons
npm install react-native-fast-image

# Development Dependencies
npm install -D @types/react-native-vector-icons
npm install -D eslint @typescript-eslint/eslint-plugin prettier
npm install -D jest @testing-library/react-native
```

### **4. Initialize Backend**
```bash
cd ../../backend

# Initialize Node.js project
npm init -y

# Install dependencies
npm install express cors helmet morgan
npm install @supabase/supabase-js
npm install socket.io
npm install jsonwebtoken bcryptjs
npm install joi dotenv

# Install TypeScript dependencies
npm install -D typescript @types/node @types/express
npm install -D @types/cors @types/jsonwebtoken @types/bcryptjs
npm install -D nodemon ts-node
npm install -D jest @types/jest supertest @types/supertest

# Initialize TypeScript
npx tsc --init
```

## 📱 **React Native Configuration**

### **Configure NativeWind (Tailwind CSS)**
Create `tailwind.config.js` in each app:
```javascript
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
        },
      },
    },
  },
  plugins: [],
};
```

### **Configure Metro Bundler**
Update `metro.config.js`:
```javascript
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: './src/styles.css' });
```

## 🔧 **Backend Configuration**

### **Environment Variables**
Create `.env` file in backend:
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Supabase Configuration
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# JWT Configuration
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=24h

# External Services
GOOGLE_MAPS_API_KEY=your_google_maps_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### **TypeScript Configuration**
Update `tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

## 🏃‍♂️ **Running the Project**

### **Start Development Servers**
```bash
# Terminal 1: Start Backend
cd backend
npm run dev

# Terminal 2: Start React Native Metro
cd mobile/ThekedariCustomer
npx react-native start

# Terminal 3: Run on Android
cd mobile/ThekedariCustomer
npx react-native run-android
```

### **Useful Development Commands**
```bash
# Clean React Native cache
npx react-native start --reset-cache

# Clean Android build
cd android && ./gradlew clean && cd ..

# Install pods (iOS)
cd ios && pod install && cd ..

# Run tests
npm test

# Format code
npm run format

# Lint code
npm run lint
```

## 📋 **Development Checklist**

### **Phase 2 Setup Tasks**
- [ ] Install Node.js 18+ LTS
- [ ] Install React Native CLI
- [ ] Create project structure
- [ ] Initialize React Native apps
- [ ] Install core dependencies
- [ ] Configure NativeWind + NativeBase
- [ ] Set up Redux Toolkit store
- [ ] Initialize backend with TypeScript
- [ ] Configure Supabase connection
- [ ] Set up development scripts
- [ ] Test basic app compilation
- [ ] Verify device/emulator connectivity

### **Ready for Development**
Once all setup tasks are complete, you'll be ready to start:
- ✅ Building UI components with NativeBase + NativeWind
- ✅ Implementing Redux state management
- ✅ Creating API endpoints in the backend
- ✅ Integrating with Supabase database
- ✅ Adding real-time features with Socket.io

---
**Document Version:** 1.0  
**Created:** September 6, 2025  
**Status:** Ready for Phase 2 Implementation
