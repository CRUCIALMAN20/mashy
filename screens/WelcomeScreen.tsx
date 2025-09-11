import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiService from '../services/ApiService';
import LocationService from '../services/LocationService';

interface WelcomeScreenProps {
  navigation: any;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [serverStatus, setServerStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    checkInitialSetup();
  }, []);

  const checkInitialSetup = async () => {
    try {
      // Check if user is already logged in
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        const userResponse = await ApiService.getCurrentUser();
        if (userResponse.success) {
          // User is logged in, go to main app
          navigation.replace('MainApp');
          return;
        } else {
          // Invalid token, remove it
          await AsyncStorage.removeItem('authToken');
        }
      }

      // Check server status
      const isServerOnline = await ApiService.checkServerHealth();
      setServerStatus(isServerOnline ? 'online' : 'offline');

      // Request location permission early
      await LocationService.requestLocationPermission();

    } catch (error) {
      console.error('Setup error:', error);
      setServerStatus('offline');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = () => {
    console.log('WelcomeScreen: handleSignUp called, serverStatus:', serverStatus);
    if (serverStatus === 'offline') {
      Alert.alert(
        'Server Offline',
        'The dating server is currently offline. You can still explore in demo mode or try again later.',
        [
          { text: 'Demo Mode', onPress: () => navigation.navigate('MainApp') },
          { text: 'Try Again', onPress: checkInitialSetup },
          { text: 'Cancel', style: 'cancel' }
        ]
      );
      return;
    }
    console.log('WelcomeScreen: Navigating to SignupScreenReal');
    navigation.navigate('SignupScreenReal');
  };

  const handleSignIn = () => {
    console.log('WelcomeScreen: handleSignIn called, serverStatus:', serverStatus);
    if (serverStatus === 'offline') {
      Alert.alert(
        'Server Offline',
        'The dating server is currently offline. You can still explore in demo mode or try again later.',
        [
          { text: 'Demo Mode', onPress: () => navigation.navigate('MainApp') },
          { text: 'Try Again', onPress: checkInitialSetup },
          { text: 'Cancel', style: 'cancel' }
        ]
      );
      return;
    }
    console.log('WelcomeScreen: Navigating to LoginScreenReal');
    navigation.navigate('LoginScreenReal');
  };

  const handleDemoMode = () => {
    navigation.navigate('MainApp');
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF4458" />
          <Text style={styles.loadingText}>Setting up Smashy...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#FF6B6B', '#FF4458', '#E63946']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          {/* Logo and Title */}
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>💕</Text>
            <Text style={styles.title}>Smashy</Text>
            <Text style={styles.subtitle}>Find Your Perfect Match</Text>
          </View>

          {/* App Features */}
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Completely Free Dating</Text>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>💝</Text>
              <Text style={styles.featureText}>There's always a partner for everyone</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>🌟</Text>
              <Text style={styles.featureText}>Find your soulmate regardless of your needs</Text>
            </View>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>💬</Text>
              <Text style={styles.featureText}>Safe and secure messaging</Text>
            </View>
          </View>

          {/* Server Status */}
          <View style={styles.statusContainer}>
            <View style={[styles.statusDot, serverStatus === 'online' ? styles.online : styles.offline]} />
            <Text style={styles.statusText}>
              Server: {serverStatus === 'checking' ? 'Checking...' : serverStatus === 'online' ? 'Online' : 'Offline'}
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.primaryButton} onPress={handleSignUp}>
              <Text style={styles.primaryButtonText}>Create Account</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryButton} onPress={handleSignIn}>
              <Text style={styles.secondaryButtonText}>Sign In</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.demoButton} onPress={handleDemoMode}>
              <Text style={styles.demoButtonText}>Explore Demo Mode</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <Text style={styles.footer}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
  flex: 1,
  paddingHorizontal: 20,
  justifyContent: 'space-between',
  paddingTop: 50,
  paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 80,
    marginBottom: 10,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#FFE5E5',
    textAlign: 'center',
  },
  featuresContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 25,
    marginBottom: 20,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  featureText: {
    fontSize: 16,
    color: '#FFF',
    flex: 1,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  online: {
    backgroundColor: '#4CAF50',
  },
  offline: {
    backgroundColor: '#F44336',
  },
  statusText: {
    color: '#FFF',
    fontSize: 14,
  },
  buttonsContainer: {
  marginVertical: 15,
  // ensure buttons are reachable on short screens
  paddingBottom: 10,
  marginBottom: 6,
  },
  primaryButton: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FF4458',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FFF',
    borderRadius: 15,
    paddingVertical: 16,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  demoButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  demoButtonText: {
    color: '#FFE5E5',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
  footer: {
  fontSize: 12,
  color: '#FFE5E5',
  textAlign: 'center',
  lineHeight: 16,
  marginBottom: 8,
  },
});

export default WelcomeScreen;
