import React, {useCallback, useRef, useMemo, useEffect, useState} from 'react';
import {StyleSheet, View, Text, Pressable} from 'react-native';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetFooter,
  BottomSheetFooterProps,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {Camera, CodeScanner, getCameraDevice} from 'react-native-vision-camera';
import {useStore} from '../store';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import WebView from 'react-native-webview';
import {MESSAGE_KEY} from '../message';

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
  },
  cameraContainer: {
    height: 350,
    position: 'relative',
    backgroundColor: 'blue',
  },
  footerContainer: {
    backgroundColor: '#00f',
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    color: 'white',
    fontSize: 16,
    lineHeight: 24,
  },
});

const QrScanner = ({webviewRef}: {webviewRef: React.RefObject<WebView>}) => {
  const sheetRef = useRef<BottomSheet>(null);
  const insets = useSafeAreaInsets();
  const isBarcodeCameraOpen = useStore(state => state.isBarcodeCameraOpen);
  const [result, setResult] = useState<string | undefined>(undefined);
  const isScanning = useRef(true);

  const snapPoints = useMemo(() => [424 + insets.bottom], [insets.bottom]);

  useEffect(() => {
    if (isBarcodeCameraOpen) {
      isScanning.current = true;
    }
    sheetRef.current?.snapToIndex(isBarcodeCameraOpen ? 0 : -1);
  }, [isBarcodeCameraOpen]);

  const handleClosePress = useCallback(() => {
    useStore.setState({isBarcodeCameraOpen: false});
    sheetRef.current?.close();
  }, []);

  const handleSheetChanges = useCallback(
    (index: number) => {
      if (index === -1) {
        handleClosePress();
      }
    },
    [handleClosePress],
  );

  useEffect(() => {
    if (result) {
      webviewRef?.current?.postMessage(
        JSON.stringify({
          key: MESSAGE_KEY.camera.barcodeScanReceiveMessage,
          value: result,
        }),
      );
      setResult(undefined);
      handleClosePress();
    }
  }, [result, handleClosePress, webviewRef]);

  const devices = Camera.getAvailableCameraDevices();
  const device = getCameraDevice(devices, 'back');
  const codeScanner: CodeScanner = {
    codeTypes: ['ean-13', 'ean-8', 'qr'],
    onCodeScanned: codes => {
      if (codes.length && isScanning.current) {
        isScanning.current = false;
        setResult(codes[0].value);
      }
    },
  };

  const renderFooter = useCallback(
    (props: BottomSheetFooterProps) => (
      <BottomSheetFooter {...props} bottomInset={0}>
        <Pressable onPress={handleClosePress}>
          <View
            style={[
              styles.footerContainer,
              {paddingBottom: insets.bottom + 13},
            ]}>
            <Text style={styles.footerText}>닫기</Text>
          </View>
        </Pressable>
      </BottomSheetFooter>
    ),
    [handleClosePress, insets.bottom],
  );

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
      />
    ),
    [],
  );

  return (
    <>
      <BottomSheet
        ref={sheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        enableDynamicSizing={false}
        onChange={handleSheetChanges}
        footerComponent={renderFooter}
        backdropComponent={renderBackdrop}>
        <BottomSheetView style={styles.contentContainer}>
          <View style={styles.cameraContainer}>
            {!!device && (
              <Camera
                device={device}
                codeScanner={codeScanner}
                isActive={true}
                style={StyleSheet.absoluteFill}
              />
            )}
          </View>
        </BottomSheetView>
      </BottomSheet>
    </>
  );
};

export default QrScanner;
