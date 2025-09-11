import React, { useState, useEffect } from "react";
import { Text, TouchableOpacity } from "react-native";
import * as Location from 'expo-location';
import Icon from "./Icon";
import styles, { DARK_GRAY } from "../assets/styles";

const City = () => {
  const [currentCity, setCurrentCity] = useState<string>("Loading...");

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      // Request location permissions
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setCurrentCity('Location not available');
        return;
      }

      // Get current position
      const location = await Location.getCurrentPositionAsync({});
      
      // Reverse geocode to get city name
      const reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (reverseGeocode.length > 0) {
        const address = reverseGeocode[0];
        const city = address.city || address.subAdministrativeArea || address.region || 'Unknown City';
        setCurrentCity(city);
      } else {
        setCurrentCity('Unknown Location');
      }
    } catch (error) {
      console.error('Error getting location:', error);
      setCurrentCity('New York'); // Fallback to default
    }
  };

  return (
    <TouchableOpacity style={styles.city} onPress={getCurrentLocation}>
      <Text style={styles.cityText}>
        <Icon name="location-sharp" size={13} color={DARK_GRAY} /> {currentCity}
      </Text>
    </TouchableOpacity>
  );
};

export default City;
