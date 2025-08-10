import React, {useRef} from 'react';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {Platform, StatusBar, StyleSheet} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

import {WebviewContainer} from './components/webviewContainer';
import {useHideSplashScreen} from './hooks/useHideSplashScreen';
import {useForegroundNotification} from './hooks/useForegroundNotification';
import {useInitialPermission} from './hooks/useInitialPermission';
import QrScanner from './components/qrScanner';
import WebView from 'react-native-webview';
import RefreshController from './components/refreshController';
import {useGetNotificationData} from './hooks/useGetNotificationData';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

function App(): React.JSX.Element {
  const webviewRef = useRef<WebView>(null);

  useHideSplashScreen();
  useForegroundNotification();
  useInitialPermission();
  useGetNotificationData();

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.container}>
        <SafeAreaView style={styles.container}>
          <StatusBar barStyle={'dark-content'} backgroundColor={'#fff'} />
          {Platform.OS === 'ios' ? (
            <WebviewContainer ref={webviewRef} />
          ) : (
            <RefreshController webviewRef={webviewRef}>
              <WebviewContainer ref={webviewRef} />
            </RefreshController>
          )}
          {/* <QrScanner webviewRef={webviewRef} /> */}
        </SafeAreaView>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

export default App;
