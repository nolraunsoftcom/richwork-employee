import {useEffect} from 'react';
import {Platform} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import notifee, {EventType} from '@notifee/react-native';
import {useStore} from '../store';

export const useGetNotificationData = () => {
  useEffect(() => {
    messaging().onNotificationOpenedApp(remoteMessage => {
      setTimeout(() => useStore.setState({data: remoteMessage.data}), 1000);
    });

    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (Platform.OS === 'android') {
          if (remoteMessage) {
            setTimeout(
              () => useStore.setState({data: remoteMessage.data}),
              1000,
            );
          }
        }
      })
      .catch(console.error);

    notifee.onBackgroundEvent(async event => {
      notifee.decrementBadgeCount();
      delete event.detail.notification?.android;
      delete event.detail.notification?.ios;
      useStore.setState({data: event.detail.notification?.data});
    });

    return notifee.onForegroundEvent(({type, detail}) => {
      if (type === EventType.PRESS) {
        notifee.decrementBadgeCount();
        delete detail.notification?.android;
        delete detail.notification?.ios;
        useStore.setState({data: detail.notification?.data});
      }
    });
  }, []);
};
