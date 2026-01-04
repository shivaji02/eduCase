import React, {useEffect} from 'react';
import {StatusBar, Platform} from 'react-native';
import {Provider} from 'react-redux';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {store} from './src/store';
import {Navigation} from './src/navigation';
import {useAppLifecycle} from './src/hooks/useAppLifecycle';
import {usePersistence} from './src/hooks/usePersistence';

const AppContent: React.FC = () => {
  // Initialize persistence - loads saved data on mount
  const {isRehydrated} = usePersistence();

  // Handle app lifecycle events
  useAppLifecycle();

  if (!isRehydrated) {
    return null; // Wait for data to be restored before rendering
  }

  return <Navigation />;
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar
          barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
          backgroundColor="#1a1a2e"
        />
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
};

export default App;

