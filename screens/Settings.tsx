import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Switch,
  Slider,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SettingsProps {
  navigation: any;
}

const Settings: React.FC<SettingsProps> = ({ navigation }) => {
  // Discovery Settings State
  const [location, setLocation] = useState('Kalimoni, Kenya');
  const [distancePreference, setDistancePreference] = useState(80);
  const [onlyShowInRange, setOnlyShowInRange] = useState(true);
  const [lookingFor, setLookingFor] = useState('Women');
  const [ageRange, setAgeRange] = useState([18, 33]);
  const [onlyShowAgeRange, setOnlyShowAgeRange] = useState(true);
  const [global, setGlobal] = useState(false);

  // Control Settings State
  const [balancedRecommendations, setBalancedRecommendations] = useState(true);
  const [recentlyActive, setRecentlyActive] = useState(false);

  // Visibility Settings State
  const [visibility, setVisibility] = useState('Standard');

  const renderSettingItem = (title: string, value?: string, onPress?: () => void, showChevron: boolean = true) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <Text style={styles.settingTitle}>{title}</Text>
      {value && <Text style={styles.settingValue}>{value}</Text>}
      {showChevron && <Ionicons name="chevron-forward" size={20} color="#999" />}
    </TouchableOpacity>
  );

  const renderSwitchItem = (title: string, subtitle: string, value: boolean, onValueChange: (value: boolean) => void) => (
    <View style={styles.switchItem}>
      <View style={styles.switchTextContainer}>
        <Text style={styles.switchTitle}>{title}</Text>
        <Text style={styles.switchSubtitle}>{subtitle}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#E0E0E0', true: '#FF4458' }}
        thumbColor={value ? '#FFF' : '#FFF'}
      />
    </View>
  );

  const renderSliderItem = (title: string, value: number, onValueChange: (value: number) => void, min: number = 0, max: number = 100, unit: string = '') => (
    <View style={styles.sliderItem}>
      <Text style={styles.sliderTitle}>{title}</Text>
      <Text style={styles.sliderValue}>{value}{unit}</Text>
      <Slider
        style={styles.slider}
        minimumValue={min}
        maximumValue={max}
        value={value}
        onValueChange={onValueChange}
        minimumTrackTintColor="#FF4458"
        maximumTrackTintColor="#E0E0E0"
        thumbStyle={styles.sliderThumb}
      />
    </View>
  );

  const renderCheckmarkItem = (title: string, isSelected: boolean, onPress: () => void, badge?: string) => (
    <TouchableOpacity style={styles.checkmarkItem} onPress={onPress}>
      <View style={styles.checkmarkContent}>
        <Text style={styles.checkmarkTitle}>{title}</Text>
        {badge && <View style={styles.badge}><Text style={styles.badgeText}>{badge}</Text></View>}
      </View>
      {isSelected && <Ionicons name="checkmark" size={20} color="#FF4458" />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.headerButton}>Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.headerButton}>Done</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Discovery Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>DISCOVERY SETTINGS</Text>
          
          {renderSettingItem('Location', location, () => {
            // Handle location change
            console.log('Change location');
          })}

          {renderSliderItem('Distance Preference', distancePreference, setDistancePreference, 1, 160, ' km')}

          {renderSwitchItem(
            'Only show people in this range',
            '',
            onlyShowInRange,
            setOnlyShowInRange
          )}

          {renderSettingItem('Looking for', lookingFor, () => {
            // Handle looking for change
            console.log('Change looking for');
          })}

          <View style={styles.ageRangeContainer}>
            <Text style={styles.ageRangeTitle}>Age Preference</Text>
            <Text style={styles.ageRangeValue}>{ageRange[0]} - {ageRange[1]}</Text>
            <View style={styles.ageSliderContainer}>
              <Slider
                style={styles.ageSlider}
                minimumValue={18}
                maximumValue={55}
                value={ageRange[0]}
                onValueChange={(value) => setAgeRange([Math.round(value), ageRange[1]])}
                minimumTrackTintColor="#FF4458"
                maximumTrackTintColor="#E0E0E0"
              />
              <Slider
                style={styles.ageSlider}
                minimumValue={18}
                maximumValue={55}
                value={ageRange[1]}
                onValueChange={(value) => setAgeRange([ageRange[0], Math.round(value)])}
                minimumTrackTintColor="#FF4458"
                maximumTrackTintColor="#E0E0E0"
              />
            </View>
          </View>

          {renderSwitchItem(
            'Only show people in this range',
            '',
            onlyShowAgeRange,
            setOnlyShowAgeRange
          )}

          {renderSwitchItem(
            'Global',
            'Going global will allow you to see people from around the world and play, even if you run out of profiles nearby.',
            global,
            setGlobal
          )}
        </View>

        {/* Control Who You See Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CONTROL WHO YOU SEE</Text>

          {renderCheckmarkItem(
            'Balanced Recommendations',
            balancedRecommendations,
            () => setBalancedRecommendations(!balancedRecommendations)
          )}
          <Text style={styles.settingDescription}>
            See the most relevant people to you (default)
          </Text>

          {renderCheckmarkItem(
            'Recently Active',
            recentlyActive,
            () => setRecentlyActive(!recentlyActive)
          )}
          <Text style={styles.settingDescription}>
            See the most recently active people first
          </Text>
        </View>

        {/* Control My Visibility Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CONTROL MY VISIBILITY</Text>

          {renderCheckmarkItem(
            'Standard',
            visibility === 'Standard',
            () => setVisibility('Standard')
          )}
          <Text style={styles.settingDescription}>
            You will be discoverable in the card stack
          </Text>

          {renderCheckmarkItem(
            'Incognito',
            visibility === 'Incognito',
            () => setVisibility('Incognito')
          )}
          <Text style={styles.settingDescription}>
            Only people you Like can see you
          </Text>
        </View>

        {/* Additional Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ACCOUNT SETTINGS</Text>
          
          {renderSettingItem('Notifications', undefined, () => {
            console.log('Open notifications settings');
          })}

          {renderSettingItem('Privacy', undefined, () => {
            console.log('Open privacy settings');
          })}

          {renderSettingItem('Safety', undefined, () => {
            console.log('Open safety settings');
          })}

          {renderSettingItem('Help & Support', undefined, () => {
            console.log('Open help & support');
          })}

          {renderSettingItem('About', undefined, () => {
            console.log('Open about');
          })}
        </View>

        {/* Logout Section */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton}>
            <Text style={styles.logoutButtonText}>Log Out</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton}>
            <Text style={styles.deleteButtonText}>Delete Account</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50, // Add extra padding to avoid status bar overlap
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerButton: {
    fontSize: 16,
    color: '#FF4458',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    backgroundColor: '#FFF',
    marginTop: 20,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginHorizontal: 20,
    marginBottom: 15,
    letterSpacing: 0.5,
  },
  sectionHeaderWithBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  tinderPlusBadge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 10,
  },
  tinderPlusText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  settingTitle: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  settingValue: {
    fontSize: 16,
    color: '#666',
    marginRight: 10,
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
    paddingHorizontal: 20,
    paddingBottom: 15,
    lineHeight: 18,
  },
  switchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  switchTextContainer: {
    flex: 1,
  },
  switchTitle: {
    fontSize: 16,
    color: '#000',
    marginBottom: 4,
  },
  switchSubtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  sliderItem: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  sliderTitle: {
    fontSize: 16,
    color: '#000',
    marginBottom: 5,
  },
  sliderValue: {
    fontSize: 16,
    color: '#FF4458',
    fontWeight: '600',
    textAlign: 'right',
    marginBottom: 10,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderThumb: {
    backgroundColor: '#FF4458',
    width: 20,
    height: 20,
  },
  ageRangeContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  ageRangeTitle: {
    fontSize: 16,
    color: '#000',
    marginBottom: 5,
  },
  ageRangeValue: {
    fontSize: 16,
    color: '#FF4458',
    fontWeight: '600',
    textAlign: 'right',
    marginBottom: 10,
  },
  ageSliderContainer: {
    position: 'relative',
  },
  ageSlider: {
    width: '100%',
    height: 40,
    position: 'absolute',
  },
  checkmarkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  checkmarkContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkmarkTitle: {
    fontSize: 16,
    color: '#000',
  },
  badge: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 10,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  premiumButton: {
    backgroundColor: '#FFD700',
    marginHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 10,
  },
  premiumButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  logoutButtonText: {
    fontSize: 16,
    color: '#FF4458',
    fontWeight: '500',
  },
  deleteButton: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 16,
    color: '#FF4458',
    fontWeight: '500',
  },
  bottomSpacing: {
    height: 50,
  },
});

export default Settings;
