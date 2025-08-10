import Clipboard from '@react-native-clipboard/clipboard';

export const clipboard = {
  getText: async () => {
    return await Clipboard.getString();
  },
  setText: (text: string) => {
    Clipboard.setString(text);
  },
};
