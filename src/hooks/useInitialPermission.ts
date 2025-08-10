import {useEffect} from 'react';
import {Platform} from 'react-native';
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions';
import {notification} from '../libs/notification';
import {geolocation} from '../libs/geolocation';
import {camera} from '../libs/camera';

export const useInitialPermission = () => {
  useEffect(() => {
    async function requestPermissions() {
      await notification.requestNotificationPermission();
      await geolocation.checkPermission();
      await camera.checkPermission();

      if (Platform.OS === 'ios') {
        const result = await check(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY);

        if (result === RESULTS.DENIED) {
          await request(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY);
        }
      }
    }
    requestPermissions();
  }, []);
};
