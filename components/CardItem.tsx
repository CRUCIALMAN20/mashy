import React, { useState } from "react";
import { Text, View, Image, Dimensions, TouchableOpacity } from "react-native";
import Icon from "./Icon";
import { CardItemT } from "../types";
import styles, {
  DISLIKE_ACTIONS,
  FLASH_ACTIONS,
  LIKE_ACTIONS,
  STAR_ACTIONS,
  WHITE,
  GRAY,
} from "../assets/styles";

const CardItem = ({
  description,
  hasActions,
  hasVariant,
  image,
  images,
  distance,
  isOnline,
  matches,
  name,
  onProfilePress,
  onSuperLike,
  onLike,
  onDislike,
  onBoost,
}: CardItemT) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const photoArray = images && images.length > 0 ? images : [image];
  const totalPhotos = photoArray.length;

  // Custom styling
  const fullWidth = Dimensions.get("window").width;

  const imageStyle = [
    {
      borderRadius: 8,
      width: hasVariant ? fullWidth / 2 - 30 : fullWidth - 80,
      height: hasVariant ? 170 : 350,
      margin: hasVariant ? 0 : 20,
    },
  ];

  const nameStyle = [
    {
      paddingTop: hasVariant ? 10 : 15,
      paddingBottom: hasVariant ? 5 : 7,
      color: "#363636",
      fontSize: hasVariant ? 15 : 30,
    },
  ];

  const handleLeftTap = () => {
    if (totalPhotos > 1) {
      setCurrentImageIndex((prev) => 
        prev > 0 ? prev - 1 : totalPhotos - 1
      );
    }
  };

  const handleRightTap = () => {
    if (totalPhotos > 1) {
      setCurrentImageIndex((prev) => 
        (prev + 1) % totalPhotos
      );
    }
  };

  const handleCenterTap = () => {
    if (onProfilePress) {
      onProfilePress();
    }
  };

  return (
    <View style={styles.containerCardItem}>
      {/* IMAGE WITH PHOTO NAVIGATION */}
      <View style={styles.imageContainer}>
        {(() => {
          const current = photoArray[currentImageIndex];
          const resolvedSource =
            typeof current === 'string'
              ? { uri: current }
              : current;
          return <Image source={resolvedSource} style={imageStyle} />;
        })()}
        
        {/* Photo Navigation Overlay */}
        {totalPhotos > 1 && (
          <View style={styles.photoNavigation}>
            {/* Left tap area */}
            <TouchableOpacity 
              style={styles.leftTapArea}
              onPress={handleLeftTap}
              activeOpacity={1}
            />
            
            {/* Center tap area */}
            <TouchableOpacity 
              style={styles.centerTapArea}
              onPress={handleCenterTap}
              activeOpacity={0.9}
            />
            
            {/* Right tap area */}
            <TouchableOpacity 
              style={styles.rightTapArea}
              onPress={handleRightTap}
              activeOpacity={1}
            />
          </View>
        )}

        {/* Single photo center tap */}
        {totalPhotos === 1 && (
          <TouchableOpacity 
            style={styles.fullImageTap}
            onPress={handleCenterTap}
            activeOpacity={0.9}
          />
        )}

        {/* Photo indicators */}
        {totalPhotos > 1 && (
          <View style={styles.photoIndicators}>
            {photoArray.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  index === currentImageIndex && styles.activeIndicator
                ]}
              />
            ))}
          </View>
        )}

        {/* Distance overlay */}
        {distance && (
          <View style={styles.distanceOverlay}>
            <Icon name="location-outline" color={WHITE} size={12} />
            <Text style={styles.distanceText}>{distance}</Text>
          </View>
        )}
      </View>

      {/* MATCHES */}
      {matches && (
        <View style={styles.matchesCardItem}>
          <Text style={styles.matchesTextCardItem}>
            <Icon name="heart" color={WHITE} size={13} /> {matches}% Match!
          </Text>
        </View>
      )}

      {/* NAME */}
      <Text style={nameStyle}>{name}</Text>

      {/* SPACING BETWEEN NAME AND DESCRIPTION */}
      <View style={{ height: 5 }} />

      {/* DESCRIPTION */}
      {description && (
        <Text style={styles.descriptionCardItem}>{description}</Text>
      )}

      {/* STATUS */}
      {!description && (
        <View style={styles.status}>
          <View style={isOnline ? styles.online : styles.offline} />
          <Text style={styles.statusText}>
            {isOnline ? "Online" : "Offline"}
          </Text>
        </View>
      )}

      {/* ACTIONS */}
      {hasActions && (
        <View style={styles.actionsCardItem}>
          <TouchableOpacity 
            style={styles.miniButton}
            onPress={onSuperLike}
          >
            <Icon name="star" color={STAR_ACTIONS} size={14} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.button}
            onPress={onLike}
          >
            <Icon name="heart" color={LIKE_ACTIONS} size={25} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.button}
            onPress={onDislike}
          >
            <Icon name="close" color={DISLIKE_ACTIONS} size={25} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.miniButton}
            onPress={onBoost}
          >
            <Icon name="flash" color={FLASH_ACTIONS} size={14} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default CardItem;
