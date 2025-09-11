import React from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { Icon } from "../components";
import DEMO from "../assets/data/demo";
import { useUser } from "../context/UserContext";
import styles, { 
  WHITE, 
  PRIMARY_COLOR, 
  DARK_GRAY, 
  GRAY,
  SECONDARY_COLOR 
} from "../assets/styles";

interface ProfileProps {
  navigation: any;
}

// Function to calculate profile completion percentage
const calculateProfileCompletion = (user: any) => {
  if (!user) return 0;
  
  const fields = [
    { key: 'name', weight: 15 },
    { key: 'age', weight: 10 },
    { key: 'datingGoal', weight: 20 },
    { key: 'interests', weight: 20, isArray: true, minLength: 3 },
    { key: 'lifestyle.education', weight: 10 },
    { key: 'lifestyle.jobTitle', weight: 10 },
    { key: 'preferences.ageRange', weight: 5 },
    { key: 'preferences.maxDistance', weight: 5 },
    { key: 'preferences.datingGoals', weight: 5, isArray: true }
  ];
  
  let completedWeight = 0;
  
  fields.forEach(field => {
    const value = field.key.includes('.') 
      ? field.key.split('.').reduce((obj, key) => obj?.[key], user)
      : user[field.key];
    
    if (field.isArray) {
      if (Array.isArray(value) && value.length >= (field.minLength || 1)) {
        completedWeight += field.weight;
      }
    } else {
      if (value !== null && value !== undefined && value !== '') {
        completedWeight += field.weight;
      }
    }
  });
  
  return Math.round(completedWeight);
};

const Profile: React.FC<ProfileProps> = ({ navigation }) => {
  const { currentUser } = useUser();
  
  console.log('Profile: Current user from context:', currentUser);
  
  const {
    age,
    photos,
    name,
  } = currentUser || {};
  
  console.log('Profile: Extracted data - name:', name, 'age:', age, 'photos:', photos);
  
  const completionPercentage = calculateProfileCompletion(currentUser);
  const image = photos && photos.length > 0 ? { uri: photos[0] } : DEMO[7].image;

  return (
    <SafeAreaView style={profileStyles.container}>
      <ScrollView style={profileStyles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={profileStyles.header}>
          {/* Profile Image with Completion Ring */}
          <TouchableOpacity 
            style={profileStyles.profileImageContainer}
            onPress={() => navigation.navigate('EditProfile')}
          >
            <View style={[profileStyles.completionRing, { 
              borderColor: completionPercentage >= 70 ? '#4CAF50' : 
                          completionPercentage >= 40 ? '#FF9800' : '#FF4458',
              borderWidth: completionPercentage > 0 ? 4 : 2
            }]}>
              <Image source={image} style={profileStyles.profileImage} />
            </View>
          </TouchableOpacity>

          {/* Profile Completion Info */}
          <View style={profileStyles.completionInfo}>
            <Text style={profileStyles.completionPercentage}>{completionPercentage}% complete</Text>
          </View>

          {/* Name and Age */}
          <Text style={profileStyles.nameText}>
            {name || "Complete your profile"}, {age}
          </Text>
          {currentUser && (
            <Icon name="checkmark-circle" size={20} color={GRAY} style={profileStyles.verifyIcon} />
          )}
        </View>

        {/* Action Buttons */}
        <View style={profileStyles.actionButtons}>
          <TouchableOpacity 
            style={profileStyles.actionButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Icon name="settings-outline" size={24} color={DARK_GRAY} />
            <Text style={profileStyles.actionButtonText}>Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={profileStyles.actionButton}
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Icon name="create-outline" size={24} color={DARK_GRAY} />
            <Text style={profileStyles.actionButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Additional spacing for bottom navigation */}
        <View style={profileStyles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const profileStyles = {
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    alignItems: "center" as const,
    paddingTop: 40,
    paddingBottom: 30,
    backgroundColor: WHITE,
  },
  profileImageContainer: {
    position: "relative" as const,
    marginBottom: 15,
  },
  completionRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#E0E0E0",
    padding: 4,
    backgroundColor: WHITE,
  },
  profileImage: {
    width: "100%" as const,
    height: "100%" as const,
    borderRadius: 56,
  },
  nameText: {
    fontSize: 24,
    fontWeight: "600" as const,
    color: DARK_GRAY,
    marginBottom: 5,
  },
  verifyIcon: {
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: "row" as const,
    justifyContent: "space-around" as const,
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: WHITE,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  actionButton: {
    alignItems: "center" as const,
    flex: 1,
  },
  actionButtonText: {
    fontSize: 12,
    color: DARK_GRAY,
    marginTop: 5,
    textAlign: "center" as const,
  },
  section: {
    backgroundColor: WHITE,
    marginTop: 10,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  sectionHeader: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    marginBottom: 15,
  },
  sectionIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: DARK_GRAY,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: GRAY,
    marginTop: 2,
  },
  likesDots: {
    flexDirection: "row" as const,
    justifyContent: "center" as const,
    gap: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E0E0E0",
  },
  goldSection: {
    backgroundColor: "#FFD700",
    marginHorizontal: 20,
    marginTop: 20,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: "center" as const,
  },
  goldText: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#B8860B",
  },
  bottomSpacing: {
    height: 100, // Space for bottom navigation
  },
  completionInfo: {
    marginTop: 15,
    marginBottom: 10,
    backgroundColor: "#FFE6E9",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  completionPercentage: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#FF4458",
    textAlign: "center" as const,
  },
};

export default Profile;
