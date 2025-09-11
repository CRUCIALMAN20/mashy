import React, { useEffect } from "react";
import {
  View,
  Text,
  Animated,
  Dimensions,
} from "react-native";
import styles, { PRIMARY_COLOR, WHITE } from "../assets/styles";

const { width, height } = Dimensions.get("window");

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  useEffect(() => {
    // Start animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Auto-complete after 2.5 seconds
    const timer = setTimeout(() => {
      onLoadingComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: PRIMARY_COLOR,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 64,
            fontWeight: "bold",
            color: WHITE,
            textShadowColor: "rgba(0, 0, 0, 0.3)",
            textShadowOffset: { width: 2, height: 2 },
            textShadowRadius: 10,
            marginBottom: 20,
          }}
        >
          💕 Smashy
        </Text>
        <Text
          style={{
            fontSize: 18,
            color: WHITE,
            textAlign: "center",
            fontWeight: "300",
            letterSpacing: 2,
            opacity: 0.9,
          }}
        >
          Find Your Perfect Match
        </Text>
      </Animated.View>
    </View>
  );
};

export default LoadingScreen;
