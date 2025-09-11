import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
  Alert,
  Image,
} from "react-native";
import * as ImagePicker from 'expo-image-picker';
import Icon from "../components/Icon";
import { useUser } from "../context/UserContext";
import styles, {
  PRIMARY_COLOR,
  SECONDARY_COLOR,
  WHITE,
  DARK_GRAY,
  GRAY,
} from "../assets/styles";

interface PhotoUploadScreenProps {
  onComplete: () => void;
}

const PhotoUploadScreen = ({ onComplete }: PhotoUploadScreenProps) => {
  const [photos, setPhotos] = useState<(string | null)[]>([null, null, null, null, null, null]);
  const { updatePhotos } = useUser();

  const handlePhotoSelect = async (index: number) => {
    Alert.alert(
      "Select Photo",
      "Choose how you'd like to add your photo",
      [
        {
          text: "Camera",
          onPress: () => openCamera(index),
        },
        {
          text: "Photo Library",
          onPress: () => openImagePicker(index),
        },
        { text: "Cancel", style: "cancel" },
      ]
    );
  };

  const openCamera = async (index: number) => {
    try {
      // Request camera permissions
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Camera permission is required to take photos.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 5],
        quality: 0.8,
      });

      console.log('Camera result:', result);

      if (!result.canceled) {
        const newPhotos = [...photos];
        // The new API returns an assets array
        if (result.assets && result.assets.length > 0) {
          newPhotos[index] = result.assets[0].uri;
        } else if (result.uri) {
          // Fallback for older API format
          newPhotos[index] = result.uri;
        }
        setPhotos(newPhotos);
        console.log('Photo captured successfully for index:', index);
      } else {
        console.log('Camera capture was canceled');
      }
    } catch (error) {
      console.error('Error opening camera:', error);
      Alert.alert('Error', 'Failed to open camera. Please try again.');
    }
  };

  const openImagePicker = async (index: number) => {
    try {
      // Request media library permissions
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Photo library access is required to select photos.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 5],
        quality: 0.8,
      });

      console.log('Library result:', result);

      if (!result.canceled) {
        const newPhotos = [...photos];
        // The new API returns an assets array
        if (result.assets && result.assets.length > 0) {
          newPhotos[index] = result.assets[0].uri;
        } else if (result.uri) {
          // Fallback for older API format
          newPhotos[index] = result.uri;
        }
        setPhotos(newPhotos);
        console.log('Photo selected successfully for index:', index);
      } else {
        console.log('Image selection was canceled');
      }
    } catch (error) {
      console.error('Error opening image picker:', error);
      Alert.alert('Error', 'Failed to open photo library. Please try again.');
    }
  };

  const removePhoto = (index: number) => {
    const newPhotos = [...photos];
    newPhotos[index] = null;
    setPhotos(newPhotos);
  };

  const handleNext = () => {
    const uploadedPhotos = photos.filter(photo => photo !== null) as string[];
    if (uploadedPhotos.length >= 2) {
      console.log('Photos selected:', uploadedPhotos);
      // Save photos to user context
      updatePhotos(uploadedPhotos);
      onComplete();
    } else {
      Alert.alert(
        "Need More Photos", 
        `Please add at least 2 photos to continue. You currently have ${uploadedPhotos.length} photo${uploadedPhotos.length === 1 ? '' : 's'}.`
      );
    }
  };

  const renderPhotoSlot = (index: number) => {
    const hasPhoto = photos[index];
    const isFirstSlot = index === 0;
    const isLargeSlot = index === 0 || index === 3;

    return (
      <TouchableOpacity
        key={index}
        style={[
          photoStyles.photoSlot,
          isLargeSlot ? photoStyles.largeSlot : photoStyles.smallSlot,
          hasPhoto ? photoStyles.filledSlot : null,
        ]}
        onPress={() => handlePhotoSelect(index)}
      >
        {hasPhoto ? (
          <View style={photoStyles.photoContainer}>
            <Image source={{ uri: hasPhoto }} style={photoStyles.actualPhoto} />
            <TouchableOpacity
              style={photoStyles.removeButton}
              onPress={() => removePhoto(index)}
            >
              <Text style={photoStyles.removeButtonText}>×</Text>
            </TouchableOpacity>
            {isFirstSlot && (
              <View style={photoStyles.mainPhotoLabel}>
                <Text style={photoStyles.mainPhotoText}>Main</Text>
              </View>
            )}
          </View>
        ) : (
          <View style={photoStyles.addPhotoContainer}>
            <View style={photoStyles.addButton}>
              <Icon name="add" size={24} color={WHITE} />
            </View>
            {isFirstSlot && (
              <Text style={photoStyles.addMainText}>Add Main Photo</Text>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <ImageBackground
      source={require("../assets/images/bg.png")}
      style={styles.bg}
    >
      <SafeAreaView style={photoStyles.container}>
        {/* Header */}
        <View style={photoStyles.header}>
          <TouchableOpacity style={photoStyles.backButton}>
            <Icon name="chevron-back" size={24} color={DARK_GRAY} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={photoStyles.content}>
          <Text style={photoStyles.title}>Add your recent pics</Text>
          <Text style={photoStyles.subtitle}>
            Upload 2 photos to start. Add 4 or more to make your profile stand out.
          </Text>

          {/* Photo Grid */}
          <View style={photoStyles.photoGrid}>
            <View style={photoStyles.topRow}>
              {renderPhotoSlot(0)}
              <View style={photoStyles.rightColumn}>
                {renderPhotoSlot(1)}
                {renderPhotoSlot(2)}
              </View>
            </View>
            <View style={photoStyles.bottomRow}>
              {renderPhotoSlot(3)}
              <View style={photoStyles.rightColumn}>
                {renderPhotoSlot(4)}
                {renderPhotoSlot(5)}
              </View>
            </View>
          </View>

          <Text style={photoStyles.helpText}>
            Hold, drag and drop or press Space bar and Arrow keys to reorder your photos
          </Text>
        </View>

        {/* Footer */}
        <View style={photoStyles.footer}>
          <TouchableOpacity
            style={[
              photoStyles.nextButton,
              photos.filter(Boolean).length < 2 && photoStyles.disabledButton,
            ]}
            onPress={handleNext}
          >
            <Text
              style={[
                photoStyles.nextButtonText,
                photos.filter(Boolean).length < 2 && photoStyles.disabledButtonText,
              ]}
            >
              Next
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const photoStyles = {
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    flexDirection: "row" as const,
    alignItems: "center" as const,
  },
  backButton: {
    padding: 10,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold" as const,
    color: DARK_GRAY,
    marginBottom: 10,
    textAlign: "left" as const,
  },
  subtitle: {
    fontSize: 16,
    color: GRAY,
    marginBottom: 40,
    lineHeight: 24,
    textAlign: "left" as const,
  },
  photoGrid: {
    flex: 1,
    maxHeight: 400,
  },
  topRow: {
    flexDirection: "row" as const,
    height: "48%" as const,
    marginBottom: "4%" as const,
  },
  bottomRow: {
    flexDirection: "row" as const,
    height: "48%" as const,
  },
  rightColumn: {
    flex: 1,
    marginLeft: 8,
    justifyContent: "space-between" as const,
  },
  photoSlot: {
    backgroundColor: "#F0F0F0",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    borderStyle: "dashed" as const,
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  largeSlot: {
    flex: 1,
    marginRight: 8,
  },
  smallSlot: {
    height: "48%" as const,
  },
  filledSlot: {
    backgroundColor: "#F8F8F8",
    borderStyle: "solid" as const,
    borderColor: "#D0D0D0",
  },
  photoContainer: {
    width: "100%" as const,
    height: "100%" as const,
    borderRadius: 10,
    overflow: "hidden" as const,
  },
  demoPhoto: {
    width: "100%" as const,
    height: "100%" as const,
    backgroundColor: "#E8E8E8",
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  demoPhotoText: {
    fontSize: 40,
  },
  addPhotoContainer: {
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: PRIMARY_COLOR,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    elevation: 2,
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowColor: PRIMARY_COLOR,
    shadowOffset: { height: 2, width: 0 },
  },
  helpText: {
    fontSize: 12,
    color: GRAY,
    textAlign: "center" as const,
    marginTop: 20,
    lineHeight: 18,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 10,
  },
  nextButton: {
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 25,
    height: 50,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    elevation: 3,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowColor: PRIMARY_COLOR,
    shadowOffset: { height: 5, width: 0 },
  },
  disabledButton: {
    backgroundColor: "#E0E0E0",
  },
  nextButtonText: {
    color: WHITE,
    fontSize: 18,
    fontWeight: "600" as const,
  },
  disabledButtonText: {
    color: "#999",
  },
  actualPhoto: {
    width: "100%" as const,
    height: "100%" as const,
    borderRadius: 10,
  },
  removeButton: {
    position: "absolute" as const,
    top: 5,
    right: 5,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  removeButtonText: {
    color: WHITE,
    fontSize: 18,
    fontWeight: "bold" as const,
  },
  mainPhotoLabel: {
    position: "absolute" as const,
    bottom: 5,
    left: 5,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  mainPhotoText: {
    color: WHITE,
    fontSize: 10,
    fontWeight: "600" as const,
  },
  addMainText: {
    fontSize: 12,
    color: GRAY,
    marginTop: 8,
    textAlign: "center" as const,
  },
};

export default PhotoUploadScreen;
