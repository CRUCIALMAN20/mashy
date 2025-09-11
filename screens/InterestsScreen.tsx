import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
  ScrollView,
} from "react-native";
import Icon from "../components/Icon";
import { useUser } from "../context/UserContext";
import styles, {
  PRIMARY_COLOR,
  SECONDARY_COLOR,
  WHITE,
  DARK_GRAY,
  GRAY,
} from "../assets/styles";

interface InterestsScreenProps {
  onComplete: () => void;
}

const InterestsScreen = ({ onComplete }: InterestsScreenProps) => {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const { updateInterests } = useUser();

  const interests = [
    "Spa", "Self Care", "Heavy Metal", "House Parties", "Gymnastics",
    "Documentaries", "Drama shows", "Meditation", "Foodie", "Spotify",
    "Sushi", "Hockey", "Basketball", "Fantasy movies", "Home Workout",
    "Theater", "Cafe hopping", "Aquarium", "Sneakers", "Instagram",
    "Hot Springs", "Walking", "Running", "Travel", "Language Exchange",
    "Movies", "Action movies", "Animated movies", "Crime shows",
    "Social Development", "Gym", "Social Media", "Soul music",
    "Hip Hop", "Skincare", "Musical theater", "J-Pop", "Shisha",
    "Cricket", "Freelancing", "Skateboarding"
  ];

  const handleInterestToggle = (interest: string) => {
    setSelectedInterests(prev => {
      if (prev.includes(interest)) {
        return prev.filter(item => item !== interest);
      } else {
        return [...prev, interest];
      }
    });
  };

  const handleNext = () => {
    // Save interests to user context
    updateInterests(selectedInterests);
    onComplete();
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <ImageBackground
      source={require("../assets/images/bg.png")}
      style={styles.bg}
    >
      <SafeAreaView style={interestsStyles.container}>
        {/* Header */}
        <View style={interestsStyles.header}>
          <TouchableOpacity style={interestsStyles.backButton}>
            <Icon name="chevron-back" size={24} color={DARK_GRAY} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleSkip}>
            <Text style={interestsStyles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView style={interestsStyles.content} showsVerticalScrollIndicator={false}>
          <Text style={interestsStyles.title}>What are you into?</Text>
          <Text style={interestsStyles.subtitle}>
            You like what you like. Now, let everyone know.
          </Text>

          {/* Interests Grid */}
          <View style={interestsStyles.interestsContainer}>
            {interests.map((interest, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  interestsStyles.interestTag,
                  selectedInterests.includes(interest) && interestsStyles.selectedTag,
                ]}
                onPress={() => handleInterestToggle(interest)}
              >
                <Text
                  style={[
                    interestsStyles.interestText,
                    selectedInterests.includes(interest) && interestsStyles.selectedText,
                  ]}
                >
                  {interest}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={interestsStyles.footer}>
          <TouchableOpacity
            style={[
              interestsStyles.nextButton,
              selectedInterests.length === 0 && interestsStyles.disabledButton,
            ]}
            onPress={handleNext}
          >
            <Text
              style={[
                interestsStyles.nextButtonText,
                selectedInterests.length === 0 && interestsStyles.disabledButtonText,
              ]}
            >
              Next ({selectedInterests.length}/5)
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const interestsStyles = {
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "space-between" as const,
  },
  backButton: {
    padding: 10,
  },
  skipText: {
    fontSize: 16,
    color: PRIMARY_COLOR,
    fontWeight: "600" as const,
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
    marginBottom: 30,
    lineHeight: 24,
    textAlign: "left" as const,
  },
  interestsContainer: {
    flexDirection: "row" as const,
    flexWrap: "wrap" as const,
    gap: 8,
    marginBottom: 20,
  },
  interestTag: {
    backgroundColor: WHITE,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    elevation: 1,
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowColor: "#000",
    shadowOffset: { height: 1, width: 0 },
  },
  selectedTag: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  interestText: {
    fontSize: 14,
    color: DARK_GRAY,
    fontWeight: "500" as const,
    textAlign: "center" as const,
  },
  selectedText: {
    color: WHITE,
    fontWeight: "600" as const,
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
};

export default InterestsScreen;
