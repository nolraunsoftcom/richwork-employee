import React, {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {WebView} from 'react-native-webview';
import {config} from '../config';
import {Button, Linking, Platform, StyleSheet} from 'react-native';
import RefreshController from './refreshController';
import {useBackPressHandler} from '../hooks/useBackPressHandler';
import {
  OnShouldStartLoadWithRequest,
  ShouldStartLoadRequest,
  WebViewNavigation,
  WebViewScrollEvent,
} from 'react-native-webview/lib/WebViewTypes';
import {handleMessage} from '../message';
import {useStore} from '../store';
import {checkUrlIntent} from '../utils/checkUrlIntent';

export const WebviewContainer = forwardRef<
  WebView,
  {onScroll?: (event: WebViewScrollEvent) => void}
>((props, ref) => {
  const {onScroll} = props;
  const {data} = useStore();
  const [uri, setUri] = useState(config.uri);
  const [canGoBack, setCanGoBack] = useState(false);

  useEffect(() => {
    if (data.link) {
      setUri(data.link);
      setTimeout(() => {
        useStore.setState({data: {link: undefined}});
      }, 500);
    }
  }, [data.link]);

  useBackPressHandler(ref as React.RefObject<WebView>, canGoBack);

  const handleUrlChange = useCallback((url: string) => {
    const intentResult = checkUrlIntent(url);
    if (typeof intentResult === 'boolean') {
      return intentResult;
    }

    if (['tel:', 'sms:', 'kakaotalk:'].some(prefix => url.startsWith(prefix))) {
      Linking.openURL(url);
      return false;
    }

    if (
      !['http', 'https', 'about:blank'].some(prefix => url.startsWith(prefix))
    ) {
      return false;
    }

    console.log(url);

    return true;
  }, []);

  const onShouldStartLoadWithRequest: OnShouldStartLoadWithRequest = (
    event: ShouldStartLoadRequest,
  ) => handleUrlChange(event.url);

  const onNavigationStateChange = (event: WebViewNavigation) => {
    handleUrlChange(event.url);
    setCanGoBack(event.canGoBack);
  };

  return (
    <>
      <WebView
        // @ts-ignore
        onScroll={onScroll}
        source={{uri}}
        style={styles.container}
        ref={ref}
        originWhitelist={['*']}
        domStorageEnabled={true}
        javaScriptEnabled={true}
        allowsInlineMediaPlayback={true}
        pullToRefreshEnabled={true}
        allowsBackForwardNavigationGestures={true}
        mediaPlaybackRequiresUserAction={true}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        sharedCookiesEnabled={true}
        androidLayerType={'hardware'}
        contentMode={'recommended'}
        geolocationEnabled={false}
        cacheEnabled={true}
        applicationNameForUserAgent={'appify/1.0.0'}
        textZoom={100}
        onMessage={event => handleMessage(ref, event)}
        injectedJavaScript={config.injectJavaScript}
        onNavigationStateChange={onNavigationStateChange}
        onShouldStartLoadWithRequest={onShouldStartLoadWithRequest}
        onContentProcessDidTerminate={() => {
          if (ref && typeof ref !== 'function') {
            ref.current?.reload();
          }
        }}
      />
    </>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
