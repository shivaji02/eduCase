import React from 'react';
import {StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {store} from './src/store';
import {Navigation} from './src/navigation';
import {useAppLifecycle, usePersistence, useTheme} from './src/hooks';

const AppContent: React.FC = () => {
  // Initialize persistence - loads saved data on mount
  const {isRehydrated} = usePersistence();
  
  // Get current theme
  const {colors, isDark} = useTheme();

  // Handle app lifecycle events
  useAppLifecycle();

  if (!isRehydrated) {
    return null; // Wait for data to be restored before rendering
  }

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.primary}
      />
      <Navigation />
    </>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;
