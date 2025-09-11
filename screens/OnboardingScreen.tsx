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

interface OnboardingScreenProps {
  onComplete: (datingGoal: string) => void;
}

const OnboardingScreen = ({ onComplete }: OnboardingScreenProps) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const { updateDatingGoal } = useUser();

  const options = [
    { id: "long-term", label: "Long-term partner", emoji: "💍" },
    { id: "long-term-open", label: "Long-term, open to short", emoji: "❤️" },
    { id: "short-term-open", label: "Short-term, open to long", emoji: "💫" },
    { id: "short-term", label: "Short-term fun", emoji: "🎉" },
    { id: "escort", label: "Escort", emoji: "💋" },
    { id: "sponsor", label: "Sponsor", emoji: "💎" },
    { id: "hook-up", label: "Hook-up", emoji: "🔥" },
  ];

  const handleOptionSelect = (optionId: string) => {
    setSelectedOption(optionId);
  };

  const handleNext = () => {
    if (selectedOption) {
      console.log('OnboardingScreen: Selected option:', selectedOption);
      // Update the user's dating goal in the context
      updateDatingGoal(selectedOption);
      
      // Pass the selected option to the completion handler
      console.log('OnboardingScreen: Calling onComplete with selected option');
      onComplete(selectedOption);
    }
  };

  return (
    <View style={styles.bg}>
        <SafeAreaView style={onboardingStyles.container}>
        {/* Header */}
        <View style={onboardingStyles.header}>
          <TouchableOpacity style={onboardingStyles.backButton}>
            <Icon name="chevron-back" size={24} color={DARK_GRAY} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView 
          style={onboardingStyles.scrollContainer}
          contentContainerStyle={onboardingStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={onboardingStyles.title}>What are you looking for?</Text>
          <Text style={onboardingStyles.subtitle}>
            All good if it changes. There's something for everyone.
          </Text>

          {/* Options Grid */}
          <View style={onboardingStyles.optionsContainer}>
            {options.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  onboardingStyles.optionCard,
                  selectedOption === option.id && onboardingStyles.selectedCard,
                ]}
                onPress={() => handleOptionSelect(option.id)}
              >
                <Text style={onboardingStyles.emoji}>{option.emoji}</Text>
                <Text
                  style={[
                    onboardingStyles.optionText,
                    selectedOption === option.id && onboardingStyles.selectedText,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {/* Add extra padding at bottom to ensure last card is visible */}
          <View style={onboardingStyles.bottomPadding} />
        </ScrollView>

        {/* Footer */}
        <View style={onboardingStyles.footer}>
          <TouchableOpacity
            style={[
              onboardingStyles.nextButton,
              !selectedOption && onboardingStyles.disabledButton,
            ]}
            onPress={handleNext}
            disabled={!selectedOption}
          >
            <Text
              style={[
                onboardingStyles.nextButtonText,
                !selectedOption && onboardingStyles.disabledButtonText,
              ]}
            >
              Next
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const onboardingStyles = {
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    flexDirection: "row" as const,
    alignItems: "center" as const,
  },
  backButton: {
    padding: 10,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 20,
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
    marginBottom: 40,
    lineHeight: 24,
    textAlign: "left" as const,
  },
  optionsContainer: {
    flexDirection: "row" as const,
    flexWrap: "wrap" as const,
    justifyContent: "space-between" as const,
  },
  optionCard: {
    width: "48%" as const,
    backgroundColor: WHITE,
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    minHeight: 100,
    elevation: 2,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowColor: "#000",
    shadowOffset: { height: 2, width: 0 },
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedCard: {
    borderColor: PRIMARY_COLOR,
    backgroundColor: "#F8F6FF",
  },
  emoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  optionText: {
    fontSize: 14,
    color: DARK_GRAY,
    textAlign: "center" as const,
    fontWeight: "500" as const,
    lineHeight: 18,
  },
  selectedText: {
    color: PRIMARY_COLOR,
    fontWeight: "600" as const,
  },
  footer: {
    paddingHorizontal: 30,
    paddingBottom: 30,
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
    backgroundColor: GRAY,
  },
  nextButtonText: {
    color: WHITE,
    fontSize: 18,
    fontWeight: "600" as const,
  },
  disabledButtonText: {
    color: "#999",
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 120, // Extra space to ensure last card is visible above Next button
  },
  bottomPadding: {
    height: 20,
  },
};

export default OnboardingScreen;
