import {Alert, Platform} from 'react-native';
import {check, PERMISSIONS, request} from 'react-native-permissions';
import {useStore} from '../store';

function getPermissionName(platform: string) {
  if (platform === 'ios') {
    return PERMISSIONS.IOS.CAMERA;
  } else if (platform === 'android') {
    return PERMISSIONS.ANDROID.CAMERA;
  } else {
    throw new Error('지원하지 않는 플랫폼입니다.');
  }
}

const checkPermission = async () => {
  const PERMISSION_NAME = getPermissionName(Platform.OS);
  const cameraPermission = await check(PERMISSION_NAME);

  console.log('cameraPermission', cameraPermission);

  return new Promise<boolean>(resolve => {
    if (cameraPermission === 'denied') {
      request(PERMISSION_NAME)
        .then(status => {
          return resolve(status === 'granted');
        })
        .catch(e => {
          console.log('e', e);
        });
    } else {
      return resolve(cameraPermission === 'granted');
    }
  });
};

const barcodeScan = async () => {
  return new Promise<string>(resolve => {
    useStore.setState({isBarcodeCameraOpen: true});
    resolve('barcodeScan');
  });
};

export const camera = {
  checkPermission,
  barcodeScan,
};
