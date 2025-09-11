import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Dimensions,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface DetailedProfileProps {
  navigation: any;
  route: any;
}

const DetailedProfile: React.FC<DetailedProfileProps> = ({ navigation, route }) => {
  const { profile } = route.params;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  // Use the comprehensive profile data from the enhanced fake profiles
  const profileData = {
    ...profile,
    // Ensure detailedInfo exists and provide safe defaults
    height: profile.detailedInfo?.height || profile.height || '170 cm',
    languages: profile.detailedInfo?.languages || profile.languages || ['English'],
    zodiac: profile.detailedInfo?.zodiac || profile.zodiac || 'Not specified',
    education: profile.detailedInfo?.education || profile.lifestyle?.education || profile.education || 'Not specified',
    familyPlans: profile.detailedInfo?.familyPlans || (profile.lifestyle?.children ? 'Have children' : 'No children'),
    personalityType: profile.detailedInfo?.personalityType || 'Not specified',
    communicationStyle: profile.detailedInfo?.communicationStyle || 'Not specified',
    loveStyle: profile.detailedInfo?.loveStyle || 'Not specified',
    workout: profile.detailedInfo?.workout || profile.lifestyle?.workout || 'Sometimes',
    dietaryPreference: profile.detailedInfo?.dietaryPreference || 'Not specified',
    socialMedia: profile.detailedInfo?.socialMedia || 'Socially active',
    sleepingHabits: profile.detailedInfo?.sleepingHabits || 'In between',
    jobTitle: profile.detailedInfo?.jobTitle || profile.lifestyle?.jobTitle || profile.jobTitle || 'Not specified',
    company: profile.detailedInfo?.company || profile.company || 'Not specified',
    school: profile.detailedInfo?.school || profile.school || 'Not specified',
    
    // Enhanced lifestyle info
    lifestyle: {
      pets: profile.lifestyle?.pets ? 'Has pets' : 'No pets',
      drinking: profile.lifestyle?.drinker ? 'Socially' : 'Not for me',
      smoking: profile.lifestyle?.smoker ? 'Socially' : 'Non-smoker',
      workout: profile.detailedInfo?.workout || 'Sometimes'
    },
    
    // Enhanced basics info
    basics: {
      loveStyle: profile.detailedInfo?.loveStyle || 'Quality time',
      zodiac: profile.detailedInfo?.zodiac || 'Not specified',
      communicationStyle: profile.detailedInfo?.communicationStyle || 'Big time texter',
      education: profile.detailedInfo?.education || profile.lifestyle?.education || 'Not specified',
      personalityType: profile.detailedInfo?.personalityType || 'Not specified',
      familyPlans: profile.detailedInfo?.familyPlans || 'Not specified'
    },
    
    // Use existing interests or default
    interests: profile.interests || ['Travel', 'Music', 'Food'],
    aboutMe: profile.description || "Hey there!",
    lookingFor: profile.datingGoal === 'long-term' ? 'Long-term partner' : 
               profile.datingGoal === 'short-term' ? 'Something casual' :
               profile.datingGoal === 'hook-up' ? 'Hookups' :
               profile.datingGoal === 'sponsor' ? 'Mutually beneficial relationship' :
               'Open to anything',
               
    essentials: [
      { icon: '📍', text: profile.distance || '0 km away' },
      { icon: '📏', text: profile.detailedInfo?.height || '170 cm' },
      { icon: '🗣️', text: profile.detailedInfo?.languages?.[0] || 'English' },
      { icon: '🎓', text: profile.detailedInfo?.education || profile.lifestyle?.education || 'Education not specified' },
      { icon: '💼', text: profile.detailedInfo?.jobTitle || profile.lifestyle?.jobTitle || 'Job not specified' }
    ]
  };

  const handleScroll = (event: any) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    setScrollY(scrollY);
  };

  const renderImageIndicators = () => {
    const images = profile.images || [profile.image];
    return (
      <View style={styles.imageIndicators}>
        {images.map((_: any, index: number) => (
          <View
            key={index}
            style={[
              styles.indicator,
              index === currentImageIndex && styles.activeIndicator
            ]}
          />
        ))}
      </View>
    );
  };

  const renderEssentials = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Essentials</Text>
      {profileData.essentials.map((item: {icon: string, text: string}, index: number) => (
        <View key={index} style={styles.essentialItem}>
          <Text style={styles.essentialIcon}>{item.icon}</Text>
          <Text style={styles.essentialText}>{item.text}</Text>
        </View>
      ))}
    </View>
  );

  const renderBasics = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Basics</Text>
      
      <View style={styles.basicItem}>
        <Text style={styles.basicLabel}>Love Style</Text>
        <View style={styles.basicValue}>
          <Ionicons name="people" size={16} color="#666" style={{}} />
          <Text style={styles.basicText}>{profileData.basics.loveStyle}</Text>
        </View>
      </View>

      <View style={styles.basicItem}>
        <Text style={styles.basicLabel}>Zodiac</Text>
        <View style={styles.basicValue}>
          <Ionicons name="star" size={16} color="#666" style={{}} />
          <Text style={styles.basicText}>{profileData.basics.zodiac}</Text>
        </View>
      </View>

      <View style={styles.basicItem}>
        <Text style={styles.basicLabel}>Communication Style</Text>
        <View style={styles.basicValue}>
          <Ionicons name="call" size={16} color="#666" style={{}} />
          <Text style={styles.basicText}>{profileData.basics.communicationStyle}</Text>
        </View>
      </View>

      <View style={styles.basicItem}>
        <Text style={styles.basicLabel}>Education</Text>
        <View style={styles.basicValue}>
          <Ionicons name="school" size={16} color="#666" style={{}} />
          <Text style={styles.basicText}>{profileData.basics.education}</Text>
        </View>
      </View>
    </View>
  );

  const renderLifestyle = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Lifestyle</Text>
      
      <View style={styles.lifestyleItem}>
        <Text style={styles.lifestyleLabel}>Pets</Text>
        <View style={styles.lifestyleValue}>
          <Ionicons name="paw" size={16} color="#666" style={{}} />
          <Text style={styles.lifestyleText}>{profileData.lifestyle.pets}</Text>
        </View>
      </View>

      <View style={styles.lifestyleItem}>
        <Text style={styles.lifestyleLabel}>Drinking</Text>
        <View style={styles.lifestyleValue}>
          <Ionicons name="wine" size={16} color="#666" style={{}} />
          <Text style={styles.lifestyleText}>{profileData.lifestyle.drinking}</Text>
        </View>
      </View>

      <View style={styles.lifestyleItem}>
        <Text style={styles.lifestyleLabel}>Smoking</Text>
        <View style={styles.lifestyleValue}>
          <Ionicons name="leaf" size={16} color="#666" style={{}} />
          <Text style={styles.lifestyleText}>{profileData.lifestyle.smoking}</Text>
        </View>
      </View>

      <View style={styles.lifestyleItem}>
        <Text style={styles.lifestyleLabel}>Workout</Text>
        <View style={styles.lifestyleValue}>
          <Ionicons name="fitness" size={16} color="#666" style={{}} />
          <Text style={styles.lifestyleText}>{profileData.lifestyle.workout}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.viewAllButton}>
        <Text style={styles.viewAllText}>View all 7</Text>
        <Ionicons name="chevron-down" size={16} color="#666" style={{}} />
      </TouchableOpacity>
    </View>
  );

  const renderInterests = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Interests</Text>
      <View style={styles.interestsContainer}>
        {profileData.interests.map((interest: string, index: number) => (
          <View key={index} style={styles.interestTag}>
            <Text style={styles.interestText}>{interest}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  const renderJobAndEducation = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Work & Education</Text>
      
      {profileData.jobTitle !== 'Not specified' && (
        <View style={styles.basicItem}>
          <Text style={styles.basicLabel}>Job Title</Text>
          <View style={styles.basicValue}>
            <Text style={styles.basicText}>{profileData.jobTitle}</Text>
          </View>
        </View>
      )}

      {profileData.company !== 'Not specified' && (
        <View style={styles.basicItem}>
          <Text style={styles.basicLabel}>Company</Text>
          <View style={styles.basicValue}>
            <Text style={styles.basicText}>{profileData.company}</Text>
          </View>
        </View>
      )}

      {profileData.school !== 'Not specified' && (
        <View style={styles.basicItem}>
          <Text style={styles.basicLabel}>School</Text>
          <View style={styles.basicValue}>
            <Text style={styles.basicText}>{profileData.school}</Text>
          </View>
        </View>
      )}
    </View>
  );

  const renderMoreLifestyle = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>More Lifestyle</Text>
      
      {profileData.dietaryPreference !== 'Not specified' && (
        <View style={styles.lifestyleItem}>
          <Text style={styles.lifestyleLabel}>Diet</Text>
          <View style={styles.lifestyleValue}>
            <Text style={styles.lifestyleText}>{profileData.dietaryPreference}</Text>
          </View>
        </View>
      )}

      {profileData.socialMedia !== 'Not specified' && (
        <View style={styles.lifestyleItem}>
          <Text style={styles.lifestyleLabel}>Social Media</Text>
          <View style={styles.lifestyleValue}>
            <Text style={styles.lifestyleText}>{profileData.socialMedia}</Text>
          </View>
        </View>
      )}

      {profileData.sleepingHabits !== 'Not specified' && (
        <View style={styles.lifestyleItem}>
          <Text style={styles.lifestyleLabel}>Sleep Schedule</Text>
          <View style={styles.lifestyleValue}>
            <Text style={styles.lifestyleText}>{profileData.sleepingHabits}</Text>
          </View>
        </View>
      )}
    </View>
  );

  const renderLanguages = () => (
    profileData.languages.length > 0 && (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Languages</Text>
        <View style={styles.interestsContainer}>
          {profileData.languages.map((language: string, index: number) => (
            <View key={index} style={styles.interestTag}>
              <Text style={styles.interestText}>{language}</Text>
            </View>
          ))}
        </View>
      </View>
    )
  );

  const renderActionButtons = () => (
    <View style={styles.actionButtons}>
      <TouchableOpacity style={[styles.actionButton, styles.blockButton]}>
        <Text style={styles.blockButtonText}>Block {profile.name}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.actionButton, styles.reportButton]}>
        <Text style={styles.reportButtonText}>Report {profile.name}</Text>
      </TouchableOpacity>
    </View>
  );

  const renderBottomActions = () => (
    <View style={styles.bottomActions}>
      <TouchableOpacity style={styles.bottomActionButton}>
        <Ionicons name="close" size={30} color="#FF6B6B" style={{}} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.bottomActionButton}>
        <Ionicons name="star" size={30} color="#4ECDC4" style={{}} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.bottomActionButton}>
        <Ionicons name="heart" size={30} color="#4CAF50" style={{}} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Image */}
      <View style={styles.imageContainer}>
        <Image source={profile.image} style={styles.profileImage} />
        {renderImageIndicators()}
        
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-down" size={24} color="#FFF" style={{}} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.moreButton}>
            <Ionicons name="ellipsis-vertical" size={24} color="#FFF" style={{}} />
          </TouchableOpacity>
        </View>

        {/* Profile Info Overlay */}
        <View style={styles.profileOverlay}>
          <View style={styles.nameContainer}>
            <Text style={styles.profileName}>{profile.name} {profile.age}</Text>
            <Ionicons name="checkmark-circle" size={20} color="#4ECDC4" style={{}} />
          </View>
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        {/* Looking For Section */}
        <View style={styles.lookingForSection}>
          <Text style={styles.lookingForLabel}>Looking for</Text>
          <View style={styles.lookingForValue}>
            <Ionicons name="heart" size={16} color="#FF4458" style={{}} />
            <Text style={styles.lookingForText}>{profileData.lookingFor}</Text>
          </View>
        </View>

        {/* About Me Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About me</Text>
          <Text style={styles.aboutText}>{profileData.aboutMe}</Text>
        </View>

        {renderEssentials()}
        {renderBasics()}
        {renderLifestyle()}
        {renderMoreLifestyle()}
        {renderJobAndEducation()}
        {renderLanguages()}
        {renderInterests()}
        {renderActionButtons()}

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {renderBottomActions()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  imageContainer: {
    height: screenHeight * 0.6,
    position: 'relative',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageIndicators: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  indicator: {
    flex: 1,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 2,
    borderRadius: 1,
  },
  activeIndicator: {
    backgroundColor: '#FFF',
  },
  header: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileOverlay: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileName: {
    fontSize: 32,
    fontWeight: '600',
    color: '#FFF',
    marginRight: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  scrollContent: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  lookingForSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  lookingForLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  lookingForValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lookingForText: {
    fontSize: 16,
    color: '#000',
    marginLeft: 8,
    fontWeight: '500',
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 15,
  },
  aboutText: {
    fontSize: 16,
    color: '#000',
    lineHeight: 22,
  },
  essentialItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  essentialIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  essentialText: {
    fontSize: 16,
    color: '#000',
  },
  basicItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  basicLabel: {
    fontSize: 16,
    color: '#000',
    flex: 1,
  },
  basicValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  basicText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 8,
  },
  lifestyleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  lifestyleLabel: {
    fontSize: 16,
    color: '#000',
    flex: 1,
  },
  lifestyleValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lifestyleText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 8,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginTop: 8,
  },
  viewAllText: {
    fontSize: 16,
    color: '#666',
    marginRight: 4,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestTag: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  interestText: {
    fontSize: 14,
    color: '#000',
  },
  actionButtons: {
    padding: 20,
  },
  actionButton: {
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 10,
  },
  blockButton: {
    backgroundColor: '#F5F5F5',
  },
  blockButtonText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  reportButton: {
    backgroundColor: '#FF4458',
  },
  reportButtonText: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '500',
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 50,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  bottomActionButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  bottomSpacing: {
    height: 100,
  },
});

export default DetailedProfile;
