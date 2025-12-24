/**
 * Tsuki - React Native Base App
 * Production-ready base setup for medium to large mobile projects
 *
 * @format
 */

import React, {useEffect} from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {Provider, useDispatch} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {store, persistor, AppDispatch} from './src/store';
import RootNavigator from './src/navigation/RootNavigator';
import {ErrorBoundary} from './src/components/common';
import {loadUserAsync} from './src/store/slices/authSlice';
import {logger} from './src/utils';

function AppContent() {
  const isDarkMode = useColorScheme() === 'dark';
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Load user data on app start
    dispatch(loadUserAsync());
    logger.info('App initialized');
  }, [dispatch]);

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#000000' : '#FFFFFF'}
      />
      <RootNavigator />
    </SafeAreaProvider>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <GestureHandlerRootView style={{flex: 1}}>
            <AppContent />
          </GestureHandlerRootView>
        </PersistGate>
      </Provider>
    </ErrorBoundary>
  );
}

export default App;
