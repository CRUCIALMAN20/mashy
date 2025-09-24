import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Switch,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { BackHandler } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '../context/UserContext';

interface EditProfileProps {
  navigation: any;
}

const EditProfile: React.FC<EditProfileProps> = ({ navigation }) => {
  const { currentUser, setCurrentUser, updateDatingGoal, updateInterests, updatePreferences } = useUser();
  const [smartPhotos, setSmartPhotos] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentField, setCurrentField] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [preferencesModalVisible, setPreferencesModalVisible] = useState(false);
  
  // Local preferences state - initialize from currentUser
  const [preferences, setPreferences] = useState({
    ageRange: currentUser?.preferences?.ageRange || { min: 22, max: 35 },
    maxDistance: currentUser?.preferences?.maxDistance || 25,
    datingGoals: currentUser?.preferences?.datingGoals || ['long-term', 'long-term-open'] as string[]
  });
  
  // User data state - using real user data from context
  const [userInfo, setUserInfo] = useState({
    jobTitle: currentUser?.lifestyle?.jobTitle || '',
    company: '',
    school: '',
    city: '',
    height: '',
    passions: currentUser?.interests || [],
    relationshipGoal: currentUser?.datingGoal || '',
    languages: [] as string[],
    lifestyle: {
      smoker: currentUser?.lifestyle?.smoker || false,
      drinker: currentUser?.lifestyle?.drinker || false,
      pets: currentUser?.lifestyle?.pets || false,
      children: currentUser?.lifestyle?.children || false,
      education: currentUser?.lifestyle?.education || '',
      jobTitle: currentUser?.lifestyle?.jobTitle || ''
    },
    basics: {} as any,
  });

  // Handle phone back button
  useEffect(() => {
    const backAction = () => {
      console.log('Hardware back button pressed');
      navigation.goBack();
      return true; // Prevent default behavior
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [navigation]);

  const profilePhotos = [
    ...(currentUser?.photos?.map(photoUri => ({ uri: photoUri })) || []),
    ...Array(9 - (currentUser?.photos?.length || 0)).fill(null)
  ].slice(0, 9);

  const lifestyleItems = [
    'Pets', 'Drinking', 'Smoking', 'Workout', 'Dietary Preference', 'Social Media', 'Sleeping Habits'
  ];

  const basicsItems = [
    'Zodiac', 'Education', 'Family Plans', 'Personality Type', 'Communication Style', 'Love Style'
  ];

  const handleInputSubmit = () => {
    if (inputValue.trim()) {
      const updatedInfo = {
        ...userInfo,
        [currentField]: inputValue.trim()
      };
      setUserInfo(updatedInfo);
      
      // Update UserContext based on field
      if (currentField === 'passions') {
        const passionsArray = inputValue.split(',').map(p => p.trim()).filter(p => p);
        updateInterests(passionsArray);
      }
      
      setInputValue('');
      setModalVisible(false);
    }
  };

  const handlePreferencesUpdate = () => {
    updatePreferences(preferences);
    setPreferencesModalVisible(false);
  };

  const handleDatingGoalUpdate = (goal: string) => {
    setUserInfo(prev => ({...prev, relationshipGoal: goal}));
    updateDatingGoal(goal);
  };

  const openInputModal = (field: string, placeholder: string) => {
    setCurrentField(field);
    setInputValue(userInfo[field as keyof typeof userInfo] as string || '');
    setModalVisible(true);
  };

  const handleLifestylePress = (item: string) => {
    Alert.alert(
      item,
      `Select your ${item.toLowerCase()} preference`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Set', onPress: () => {
          setUserInfo(prev => ({
            ...prev,
            lifestyle: { ...prev.lifestyle, [item]: 'Set' }
          }));
        }}
      ]
    );
  };

  const handleBasicsPress = (item: string) => {
    Alert.alert(
      item,
      `Add your ${item.toLowerCase()} information`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Add', onPress: () => {
          setUserInfo(prev => ({
            ...prev,
            basics: { ...prev.basics, [item]: 'Added' }
          }));
        }}
      ]
    );
  };

  const renderPhotoGrid = () => {
    return (
      <View style={styles.photoGrid}>
        {profilePhotos.map((photo, index) => (
          <TouchableOpacity key={index} style={styles.photoSlot}>
            {photo ? (
              <Image source={photo} style={styles.photoImage} />
            ) : (
              <View style={styles.emptyPhotoSlot}>
                <Ionicons name="add" size={24} color="#FF4458" />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderListItem = (title: string, showAdd: boolean = true) => (
    <TouchableOpacity 
      style={styles.listItem}
      onPress={() => handleLifestylePress(title)}
    >
      <Text style={styles.listItemText}>{title}</Text>
      {userInfo.lifestyle[title] ? (
        <Text style={styles.setValue}>Set</Text>
      ) : (
        showAdd && <Text style={styles.addText}>Add</Text>
      )}
      <Ionicons name="chevron-forward" size={20} color="#666" />
    </TouchableOpacity>
  );

  const renderInfoItem = (title: string, placeholder: string, important: boolean = false) => {
    // Get value from fake userInfo data
    let value = '';
    
    switch (title) {
      case 'JOB TITLE':
        value = userInfo.jobTitle;
        break;
      case 'COMPANY':
        value = userInfo.company;
        break;
      case 'SCHOOL':
        value = userInfo.school;
        break;
      case 'LIVING IN':
        value = userInfo.city;
        break;
      default:
        value = '';
    }

    return (
      <TouchableOpacity 
        style={styles.infoItem}
        onPress={() => {
          console.log(`Opening ${title} editor`);
          openInputModal(title.toLowerCase().replace(' ', ''), placeholder);
        }}
      >
        <View style={styles.infoHeader}>
          <Text style={styles.infoTitle}>{title}</Text>
          {important && <Text style={styles.importantTag}>IMPORTANT</Text>}
          <Text style={styles.percentageText}>+5%</Text>
        </View>
        <Text style={value ? styles.infoValue : styles.infoPlaceholder}>
          {value || placeholder}
        </Text>
        <Ionicons name="chevron-forward" size={20} color="#666" style={styles.chevron} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => {
          console.log('Back button pressed');
          navigation.goBack();
        }}>
          <Text style={styles.headerButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Info</Text>
        <TouchableOpacity>
          <Text style={styles.headerButton}>Done</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Photos Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PROFILE PHOTOS</Text>
          {renderPhotoGrid()}
          <Text style={styles.photoHelpText}>
            Need a reason to complete your profile? Add more pics and you may get more Likes.
          </Text>
          <TouchableOpacity style={styles.addMediaButton}>
            <Text style={styles.addMediaText}>Add Media</Text>
          </TouchableOpacity>
          
          <View style={styles.smartPhotosContainer}>
            <Text style={styles.smartPhotosText}>Smart Photos</Text>
            <Switch
              value={smartPhotos}
              onValueChange={setSmartPhotos}
              trackColor={{ false: '#E0E0E0', true: '#FF4458' }}
              thumbColor={smartPhotos ? '#FFF' : '#FFF'}
            />
          </View>
        </View>

        {/* Lifestyle Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>LIFESTYLE</Text>
          {lifestyleItems.map((item, index) => (
            <View key={index}>
              {renderListItem(item)}
              {index < lifestyleItems.length - 1 && <View style={styles.separator} />}
            </View>
          ))}
        </View>

        {/* Job Title Section */}
        <View style={styles.section}>
          {renderInfoItem('JOB TITLE', 'Add Job Title', true)}
        </View>

        {/* Company Section */}
        <View style={styles.section}>
          {renderInfoItem('COMPANY', 'Add Company')}
        </View>

        {/* School Section */}
        <View style={styles.section}>
          {renderInfoItem('SCHOOL', 'Add School')}
        </View>

        {/* Living In Section */}
        <View style={styles.section}>
          {renderInfoItem('LIVING IN', 'Add City')}
        </View>

        {/* Passions Section */}
        <View style={styles.section}>
          <TouchableOpacity 
            style={styles.passionsItem}
            onPress={() => openInputModal('passions', 'Add Passions')}
          >
            <Text style={styles.passionsTitle}>PASSIONS</Text>
            <Text style={styles.addText}>Add</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
          <Text style={styles.passionsPlaceholder}>Add Passions</Text>
        </View>

        {/* Height Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>HEIGHT</Text>
          <TouchableOpacity 
            style={styles.listItem}
            onPress={() => openInputModal('height', 'Add height')}
          >
            <Text style={styles.listItemText}>Add height</Text>
            {userInfo.height ? (
              <Text style={styles.setValue}>{userInfo.height}</Text>
            ) : (
              <Text style={styles.addText}>Add</Text>
            )}
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Relationship Goals Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>RELATIONSHIP GOALS</Text>
          <TouchableOpacity 
            style={styles.relationshipItem}
            onPress={() => {
              Alert.alert(
                'Relationship Goals',
                'What are you looking for?',
                [
                  { text: 'Long-term partner', onPress: () => handleDatingGoalUpdate('long-term') },
                  { text: 'Long-term, open to short', onPress: () => handleDatingGoalUpdate('long-term-open') },
                  { text: 'Short-term, open to long', onPress: () => handleDatingGoalUpdate('short-term-open') },
                  { text: 'Short-term fun', onPress: () => handleDatingGoalUpdate('short-term') },
                  { text: 'Escort', onPress: () => handleDatingGoalUpdate('escort') },
                  { text: 'Sponsor', onPress: () => handleDatingGoalUpdate('sponsor') },
                  { text: 'Hook-up', onPress: () => handleDatingGoalUpdate('hook-up') },
                  { text: 'Cancel', style: 'cancel' }
                ]
              );
            }}
          >
            <Text style={styles.relationshipText}>Looking for</Text>
            <Text style={styles.relationshipValue}>{userInfo.relationshipGoal}</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Languages Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>LANGUAGES I KNOW</Text>
          <TouchableOpacity 
            style={styles.listItem}
            onPress={() => openInputModal('languages', 'Add languages')}
          >
            <Text style={styles.listItemText}>Add languages</Text>
            <Text style={styles.addText}>Add</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Basics Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>BASICS</Text>
          {basicsItems.map((item, index) => (
            <View key={index}>
              <TouchableOpacity 
                style={styles.listItem}
                onPress={() => handleBasicsPress(item)}
              >
                <Text style={styles.listItemText}>{item}</Text>
                {userInfo.basics[item] ? (
                  <Text style={styles.addText}>Added</Text>
                ) : (
                  <Text style={styles.addText}>Add</Text>
                )}
                <Ionicons name="chevron-forward" size={20} color="#666" />
              </TouchableOpacity>
              {index < basicsItems.length - 1 && <View style={styles.separator} />}
            </View>
          ))}
        </View>

        {/* Dating Preferences Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>DATING PREFERENCES</Text>
          <TouchableOpacity 
            style={styles.listItem}
            onPress={() => {
              console.log('Preferences button pressed');
              setPreferencesModalVisible(true);
            }}
          >
            <Text style={styles.listItemText}>Age Range & Distance</Text>
            <Text style={styles.setValue}>
              {preferences.ageRange.min}-{preferences.ageRange.max}, {preferences.maxDistance}km
            </Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Input Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {currentField === 'jobTitle' ? 'Job Title' :
               currentField === 'company' ? 'Company' :
               currentField === 'school' ? 'School' :
               currentField === 'city' ? 'City' : 'Information'}
            </Text>
            <TextInput
              style={styles.modalInput}
              value={inputValue}
              onChangeText={setInputValue}
              placeholder={`Enter ${currentField === 'jobTitle' ? 'job title' :
                          currentField === 'company' ? 'company' :
                          currentField === 'school' ? 'school' :
                          currentField === 'city' ? 'city' : 'information'}`}
              autoFocus={true}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.modalButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={handleInputSubmit}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextPrimary]}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Preferences Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={preferencesModalVisible}
        onRequestClose={() => setPreferencesModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Dating Preferences</Text>
            
            <View style={styles.preferenceSection}>
              <Text style={styles.preferenceLabel}>Age Range: {preferences.ageRange.min} - {preferences.ageRange.max}</Text>
              <View style={styles.sliderContainer}>
                <Text>Min: {preferences.ageRange.min}</Text>
                <Slider
                  style={styles.slider}
                  minimumValue={18}
                  maximumValue={60}
                  value={preferences.ageRange.min}
                  onValueChange={(value) => setPreferences(prev => ({
                    ...prev,
                    ageRange: { ...prev.ageRange, min: Math.round(value) }
                  }))}
                  step={1}
                  minimumTrackTintColor="#FF4458"
                  maximumTrackTintColor="#E0E0E0"
                />
              </View>
              <View style={styles.sliderContainer}>
                <Text>Max: {preferences.ageRange.max}</Text>
                <Slider
                  style={styles.slider}
                  minimumValue={18}
                  maximumValue={60}
                  value={preferences.ageRange.max}
                  onValueChange={(value) => setPreferences(prev => ({
                    ...prev,
                    ageRange: { ...prev.ageRange, max: Math.round(value) }
                  }))}
                  step={1}
                  minimumTrackTintColor="#FF4458"
                  maximumTrackTintColor="#E0E0E0"
                />
              </View>
            </View>

            <View style={styles.preferenceSection}>
              <Text style={styles.preferenceLabel}>Max Distance: {preferences.maxDistance}km</Text>
              <Slider
                style={styles.slider}
                minimumValue={1}
                maximumValue={100}
                value={preferences.maxDistance}
                onValueChange={(value) => setPreferences(prev => ({
                  ...prev,
                  maxDistance: Math.round(value)
                }))}
                step={1}
                minimumTrackTintColor="#FF4458"
                maximumTrackTintColor="#E0E0E0"
              />
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.modalButton}
                onPress={() => setPreferencesModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.modalButtonPrimary]}
                onPress={handlePreferencesUpdate}
              >
                <Text style={[styles.modalButtonText, styles.modalButtonTextPrimary]}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 50, // Add extra padding to avoid status bar overlap
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    backgroundColor: '#FFF', // Ensure white background
  },
  headerButton: {
    fontSize: 16,
    color: '#FF4458',
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    backgroundColor: '#FFF',
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginHorizontal: 20,
    marginBottom: 15,
    letterSpacing: 0.5,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 8,
  },
  photoSlot: {
    width: '31.5%',
    aspectRatio: 0.75,
    borderRadius: 12,
    overflow: 'hidden',
  },
  photoImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  emptyPhotoSlot: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    borderRadius: 12,
  },
  photoHelpText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginHorizontal: 40,
    marginTop: 20,
    lineHeight: 20,
  },
  addMediaButton: {
    backgroundColor: '#FF4458',
    marginHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
  },
  addMediaText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  smartPhotosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    marginTop: 20,
  },
  smartPhotosText: {
    fontSize: 16,
    color: '#000',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFF',
  },
  listItemText: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  addText: {
    fontSize: 16,
    color: '#FF4458',
    marginRight: 10,
  },
  setValue: {
    fontSize: 16,
    color: '#4CAF50',
    marginRight: 10,
  },
  separator: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginLeft: 20,
  },
  infoItem: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFF',
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    letterSpacing: 0.5,
  },
  importantTag: {
    backgroundColor: '#FF4458',
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 10,
  },
  percentageText: {
    fontSize: 12,
    color: '#FF4458',
    marginLeft: 'auto',
  },
  infoPlaceholder: {
    fontSize: 16,
    color: '#999',
  },
  infoValue: {
    fontSize: 16,
    color: '#000',
  },
  chevron: {
    position: 'absolute',
    right: 20,
    top: '50%',
    marginTop: -10,
  },
  passionsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFF',
  },
  passionsTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    letterSpacing: 0.5,
  },
  passionsPlaceholder: {
    fontSize: 16,
    color: '#999',
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  relationshipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFF',
  },
  relationshipText: {
    fontSize: 16,
    color: '#000',
  },
  relationshipValue: {
    fontSize: 16,
    color: '#999',
    marginLeft: 'auto',
    marginRight: 10,
  },
  bottomSpacing: {
    height: 50,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    width: '80%',
    maxWidth: 300,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    marginHorizontal: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  modalButtonPrimary: {
    backgroundColor: '#FF4458',
    borderColor: '#FF4458',
  },
  modalButtonText: {
    fontSize: 16,
    color: '#666',
  },
  modalButtonTextPrimary: {
    color: '#FFF',
  },
  preferenceSection: {
    marginBottom: 20,
  },
  preferenceLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    marginBottom: 10,
  },
  sliderContainer: {
    marginBottom: 10,
  },
  slider: {
    width: '100%',
    height: 40,
  },
});

export default EditProfile;
