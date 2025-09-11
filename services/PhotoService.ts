import * as ImagePicker from 'expo-image-picker';
import ApiService from './ApiService';
import { Alert } from 'react-native';

interface PhotoUploadResult {
  success: boolean;
  photoUrl?: string;
  error?: string;
}

class PhotoService {
  static async requestPermissions(): Promise<boolean> {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Sorry, we need camera roll permissions to upload photos!'
        );
        return false;
      }
      return true;
    } catch (error) {
      console.error('Error requesting photo permissions:', error);
      return false;
    }
  }

  static async pickImageFromLibrary(): Promise<string | null> {
    try {
      const hasPermission = await this.requestPermissions();
      if (!hasPermission) {
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 5], // Dating app photo aspect ratio
        quality: 0.8,
        allowsMultipleSelection: false,
      });

      // @ts-ignore - expo-image-picker type definitions issue
      if (!result.cancelled && result.assets?.[0]) {
        // @ts-ignore - expo-image-picker type definitions issue
        return result.assets[0].uri;
      }

      return null;
    } catch (error) {
      console.error('Error picking image from library:', error);
      Alert.alert('Error', 'Failed to pick image from library');
      return null;
    }
  }

  static async takePhoto(): Promise<string | null> {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Sorry, we need camera permissions to take photos!'
        );
        return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 5], // Dating app photo aspect ratio
        quality: 0.8,
      });

      // @ts-ignore - expo-image-picker type definitions issue
      if (!result.cancelled && result.assets?.[0]) {
        // @ts-ignore - expo-image-picker type definitions issue
        return result.assets[0].uri;
      }

      return null;
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo');
      return null;
    }
  }

  static async uploadPhoto(photoUri: string): Promise<PhotoUploadResult> {
    try {
      const response = await ApiService.uploadPhoto(photoUri);
      
      if (response.success) {
        return {
          success: true,
          photoUrl: response.data?.photoUrl,
        };
      } else {
        return {
          success: false,
          error: response.error || 'Upload failed',
        };
      }
    } catch (error) {
      console.error('Error uploading photo:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      };
    }
  }

  static showPhotoPickerOptions(onImageSelected: (uri: string) => void): void {
    Alert.alert(
      'Select Photo',
      'Choose how you want to add a photo',
      [
        {
          text: 'Camera',
          onPress: async () => {
            const uri = await this.takePhoto();
            if (uri) {
              onImageSelected(uri);
            }
          },
        },
        {
          text: 'Photo Library',
          onPress: async () => {
            const uri = await this.pickImageFromLibrary();
            if (uri) {
              onImageSelected(uri);
            }
          },
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  }

  static validateImageDimensions(uri: string): Promise<boolean> {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const aspectRatio = img.width / img.height;
        // Accept aspect ratios between 0.7 and 1.3 (roughly square to portrait)
        resolve(aspectRatio >= 0.7 && aspectRatio <= 1.3);
      };
      img.onerror = () => resolve(false);
      img.src = uri;
    });
  }
}

export default PhotoService;
