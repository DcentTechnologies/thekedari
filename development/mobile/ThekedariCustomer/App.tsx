/**
 * Thekedari Customer App - Main Application
 * On-demand skilled worker booking platform
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';

function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <HomeScreen />
    </>
  );
}


export default App;
