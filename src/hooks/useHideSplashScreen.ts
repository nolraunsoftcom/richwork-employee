import {useEffect} from 'react';
import SplashScreen from 'react-native-splash-screen';

export const useHideSplashScreen = () => {
  useEffect(() => {
    SplashScreen.hide();
    setTimeout(() => {}, 2000);
  }, []);
};
