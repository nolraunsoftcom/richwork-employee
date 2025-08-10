import messaging from '@react-native-firebase/messaging';
import {Platform} from 'react-native';
import {PermissionsAndroid} from 'react-native';
import {displayNotification} from '../hooks/useForegroundNotification';
import notifee, {AndroidImportance} from '@notifee/react-native';

const requestNotificationPermission = async () => {
  const hasPermission = async () => {
    if (Platform.OS === 'ios') {
      const authStatus = await messaging().requestPermission();
      return (
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL
      );
    }

    if (Platform.OS === 'android') {
      if (Platform.Version >= 33) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      }
      return true;
    }

    return false;
  };

  const enabled = await hasPermission();
  if (enabled) {
    messaging().subscribeToTopic('all');
  }
  return enabled;
};

const getNotificationToken = async () => {
  const token = await messaging().getToken();
  console.log('token', token);
  return token;
};

const sendLocalNotification = async (body: {title: string; body: string}) => {
  await notifee.requestPermission();
  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'default',
    importance: AndroidImportance.HIGH,
  });
  await notifee.displayNotification({
    ...body,
    android: {
      channelId,
    },
  });
};

export const notification = {
  requestNotificationPermission,
  getNotificationToken,
  sendLocalNotification,
};
