import {ConvertUrl} from '@tosspayments/widget-sdk-react-native/src/utils/convertUrl';
import SendIntentAndroid from 'react-native-send-intent';
import {Alert, Linking, Platform, ToastAndroid} from 'react-native';

const pays = [
  'supertoss://',
  'kb-acp://',
  'liivbank:/',
  'newliiv://',
  'kbbank://',
  'nhappcardansimclick://',
  'nhallonepayansimclick://',
  'nonghyupcardansimclick://',
  'lottesmartpay://',
  'lotteappcard://',
  'mpocket.online.ansimclick://',
  'ansimclickscard://',
  'tswansimclick://',
  'ansimclickipcollect://',
  'vguardstart://',
  'samsungpay://',
  'scardcertiapp://',
  'shinhan-sr-ansimclick://',
  'smshinhanansimclick://',
  'com.wooricard.wcard://',
  'newsmartpib://',
  'citispay://',
  'citicardappkr://',
  'citimobileapp://',
  'cloudpay://',
  'hanawalletmembers://',
  'hdcardappcardansimclick://',
  'smhyundaiansimclick://',
  'shinsegaeeasypayment://',
  'payco://',
  'lpayapp://',
  'ispmobile://',
  'tauthlink://',
  'ktauthexternalcall://',
  'upluscorporation://',
];

function checkTossPaymentsUrl(url: string) {
  const convertUrl = new ConvertUrl(url);
  if (convertUrl.isAppLink()) {
    convertUrl.launchApp().then(isLaunch => {
      if (isLaunch === false) {
        Alert.alert('앱이 설치되어 있지 않습니다.');
      }
    });

    return false;
  }
}

export const checkUrlIntent = (url: string) => {
  const tossPayment = checkTossPaymentsUrl(url);
  if (typeof tossPayment === 'boolean') {
    return tossPayment;
  }

  if (Platform.OS === 'android' && url.startsWith('intent:')) {
    SendIntentAndroid.openChromeIntent(url)
      .then(isOpened => {
        if (!isOpened) {
          ToastAndroid.show('앱 실행에 실패했습니다.', ToastAndroid.SHORT);
        }
      })
      .catch(() => {
        ToastAndroid.show('앱 실행에 실패했습니다.', ToastAndroid.SHORT);
      });

    return false;
  }

  if (pays.indexOf(url.split('//')[0] + '//') !== -1) {
    Linking.openURL(url);
    return false;
  }
};
