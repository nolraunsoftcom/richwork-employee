import {create} from 'zustand';

interface StoreState {
  data: {
    link?: string;
  };
  isBarcodeCameraOpen: boolean;
}
export const useStore = create<StoreState>(set => ({
  data: {
    link: undefined,
  },
  isBarcodeCameraOpen: false,
  setData: (data: StoreState['data']) => set({data}),
}));
