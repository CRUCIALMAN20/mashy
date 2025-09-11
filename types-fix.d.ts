// TypeScript declaration to fix React Navigation and component type conflicts
declare module '@expo/vector-icons' {
  import { ComponentType } from 'react';
  export const Ionicons: ComponentType<any>;
}

declare module 'react-native-card-stack-swiper' {
  import { ComponentType } from 'react';
  export default ComponentType<any>;
  export const Card: ComponentType<any>;
}

declare module 'react-native' {
  interface ImageBackgroundProps {
    children?: React.ReactNode;
  }
}

declare module 'expo-image-picker' {
  export interface ImagePickerResult {
    cancelled?: boolean;
    canceled?: boolean;
    assets?: Array<{
      uri: string;
      width: number;
      height: number;
    }>;
  }
}
