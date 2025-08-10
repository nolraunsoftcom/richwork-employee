import {Alert} from 'react-native';
import {WebView} from 'react-native-webview';
import {WebViewMessageEvent} from 'react-native-webview/lib/WebViewTypes';
import {linking} from './libs/linking';
import {notification} from './libs/notification';
import {geolocation} from './libs/geolocation';
import {device} from './libs/device';
import {haptic} from './libs/haptic';
import {HapticFeedbackTypes} from 'react-native-haptic-feedback';
import {clipboard} from './libs/clipboard';
import {camera} from './libs/camera';

export const MESSAGE_KEY = {
  notification: {
    checkPermission: 'CHECK_NOTIFICATION_PERMISSION',
    getToken: 'GET_NOTIFICATION_TOKEN',
    sendLocalNotification: 'SEND_LOCAL_NOTIFICATION',
  },
  location: {
    checkPermission: 'CHECK_LOCATION_PERMISSION',
    getCurrentPosition: 'GET_CURRENT_POSITION',
  },
  haptic: {
    trigger: 'TRIGGER_HAPTIC',
  },
  contacts: {
    checkPermission: 'CHECK_CONTACTS_PERMISSION',
    getContacts: 'GET_CONTACTS',
  },
  device: {
    getInfo: 'DEVICE_INFO',
  },
  linking: {
    openSettings: 'OPEN_SETTINGS',
    externalBrowser: 'EXTERNAL_BROWSER',
    inappBrowser: 'INAPP_BROWSER',
  },
  kakao: {
    login: 'KAKAO_LOGIN',
    logout: 'KAKAO_LOGOUT',
    unlink: 'KAKAO_UNLINK',
  },

  clipboard: {
    getText: 'GET_TEXT',
    setText: 'SET_TEXT',
  },

  camera: {
    checkPermission: 'CHECK_CAMERA_PERMISSION',
    barcodeScan: 'BARCODE_SCAN',
    barcodeScanReceiveMessage: 'BARCODE_SCAN_RECEIVE_MESSAGE',
  },
};

const safeJSONParse = (data: string): {key: string; value: any} | null => {
  try {
    return JSON.parse(data);
  } catch (error) {
    return null;
  }
};

export const handleMessage = (
  ref: React.ForwardedRef<WebView>,
  event: WebViewMessageEvent,
) => {
  const data = safeJSONParse(event.nativeEvent.data);
  if (!data) return;

  console.log('data', data);

  const {key, value} = data;
  const sendMessage = (response: any) => {
    if (ref && 'current' in ref) {
      ref.current?.postMessage(JSON.stringify({key, value: response}));
    }
  };

  try {
    switch (key) {
      /**
       * haptic
       */
      case MESSAGE_KEY.haptic.trigger:
        haptic.trigger(value as HapticFeedbackTypes);
        break;

      /**
       * device
       */
      case MESSAGE_KEY.device.getInfo:
        const response = device.getInfo();
        sendMessage(response);
        break;

      /**
       * location
       */
      case MESSAGE_KEY.location.checkPermission:
        geolocation.checkPermission().then(sendMessage);
        break;
      case MESSAGE_KEY.location.getCurrentPosition:
        geolocation.getCurrentPosition().then(sendMessage);
        break;

      /**
       * notification
       */
      case MESSAGE_KEY.notification.checkPermission:
        notification.requestNotificationPermission().then(sendMessage);
        break;
      case MESSAGE_KEY.notification.getToken:
        notification.getNotificationToken().then(sendMessage);
        break;
      case MESSAGE_KEY.notification.sendLocalNotification:
        notification.sendLocalNotification(value);
        break;

      /**
       * linking
       */
      case MESSAGE_KEY.linking.openSettings:
        linking.openSettings();
        break;
      case MESSAGE_KEY.linking.externalBrowser:
        linking.externalBrowser(value);
        break;
      case MESSAGE_KEY.linking.inappBrowser:
        linking.inappBrowser(value);
        break;

      /**
       * clipboard
       */
      case MESSAGE_KEY.clipboard.getText:
        clipboard.getText().then(sendMessage);
        break;
      case MESSAGE_KEY.clipboard.setText:
        try {
          clipboard.setText(value);
          sendMessage(true);
        } catch (e) {
          sendMessage(false);
        }
        break;

      case MESSAGE_KEY.camera.checkPermission:
        camera.checkPermission().then(sendMessage);
        break;
      case MESSAGE_KEY.camera.barcodeScan:
        camera.barcodeScan().then(sendMessage);
        break;

      /**
       * --------
       */
      default:
        console.log('처리할수 없는 메시지입니다.', key);
        break;
    }
  } catch (e) {
    console.error(e);
    Alert.alert('response error.');
  }
};
