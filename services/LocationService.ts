import * as Location from 'expo-location';
import ApiService from './ApiService';

interface LocationCoords {
  latitude: number;
  longitude: number;
}

class LocationService {
  private static currentLocation: LocationCoords | null = null;

  static async requestLocationPermission(): Promise<boolean> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Error requesting location permission:', error);
      return false;
    }
  }

  static async getCurrentLocation(): Promise<LocationCoords | null> {
    try {
      const hasPermission = await this.requestLocationPermission();
      if (!hasPermission) {
        console.log('Location permission denied');
        return null;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coords = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };

      this.currentLocation = coords;
      
      // Update location on server
      await this.updateLocationOnServer(coords);
      
      return coords;
    } catch (error) {
      console.error('Error getting current location:', error);
      return null;
    }
  }

  static async updateLocationOnServer(coords: LocationCoords): Promise<void> {
    try {
      const response = await ApiService.updateLocation(coords.latitude, coords.longitude);
      if (response.success) {
        console.log('Location updated on server');
      } else {
        console.error('Failed to update location on server:', response.error);
      }
    } catch (error) {
      console.error('Error updating location on server:', error);
    }
  }

  static getCachedLocation(): LocationCoords | null {
    return this.currentLocation;
  }

  static async getCityFromCoords(latitude: number, longitude: number): Promise<string> {
    try {
      const result = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (result.length > 0) {
        const location = result[0];
        return location.city || location.subregion || location.region || 'Unknown';
      }
      
      return 'Unknown';
    } catch (error) {
      console.error('Error getting city from coordinates:', error);
      return 'Unknown';
    }
  }

  static calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = this.toRadians(lat2 - lat1);
    const dLon = this.toRadians(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) *
        Math.cos(this.toRadians(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // Distance in kilometers
    return Math.round(distance);
  }

  private static toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  static formatDistance(distance: number): string {
    if (distance < 1) {
      return 'Less than 1 km away';
    } else if (distance === 1) {
      return '1 km away';
    } else {
      return `${distance} km away`;
    }
  }
}

export default LocationService;
