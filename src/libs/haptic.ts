import ReactNativeHapticFeedback, {
  HapticFeedbackTypes,
} from 'react-native-haptic-feedback';

const options = {
  enableVibrateFallback: false,
  ignoreAndroidSystemSettings: false,
};

const trigger = (
  type:
    | keyof typeof HapticFeedbackTypes
    | HapticFeedbackTypes = HapticFeedbackTypes.selection,
) => {
  ReactNativeHapticFeedback.trigger(type, options);
};

export const haptic = {
  trigger,
};
