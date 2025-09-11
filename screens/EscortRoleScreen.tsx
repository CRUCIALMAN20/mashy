import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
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

interface EscortRoleScreenProps {
  onComplete: () => void;
  onBack: () => void;
}

const EscortRoleScreen = ({ onComplete, onBack }: EscortRoleScreenProps) => {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const { updateEscortRole } = useUser();

  const roles = [
    { 
      id: "escort", 
      label: "I am an Escort", 
      emoji: "💋",
      description: "Provide companionship services"
    },
    { 
      id: "client", 
      label: "Looking for an Escort", 
      emoji: "🔍",
      description: "Seeking companionship services"
    },
  ];

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
  };

  const handleNext = () => {
    if (selectedRole) {
      updateEscortRole(selectedRole);
      onComplete();
    }
  };

  return (
    <View style={styles.bg}>
      <SafeAreaView style={escortRoleStyles.container}>
        {/* Header */}
        <View style={escortRoleStyles.header}>
          <TouchableOpacity style={escortRoleStyles.backButton} onPress={onBack}>
            <Icon name="chevron-back" size={24} color={DARK_GRAY} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView 
          style={escortRoleStyles.scrollContainer}
          contentContainerStyle={escortRoleStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={escortRoleStyles.title}>Choose Your Role</Text>
          <Text style={escortRoleStyles.subtitle}>
            Select whether you're providing or seeking companionship services.
          </Text>

          {/* Role Options */}
          <View style={escortRoleStyles.optionsContainer}>
            {roles.map((role) => (
              <TouchableOpacity
                key={role.id}
                style={[
                  escortRoleStyles.roleCard,
                  selectedRole === role.id && escortRoleStyles.selectedCard,
                ]}
                onPress={() => handleRoleSelect(role.id)}
              >
                <Text style={escortRoleStyles.emoji}>{role.emoji}</Text>
                <Text
                  style={[
                    escortRoleStyles.roleTitle,
                    selectedRole === role.id && escortRoleStyles.selectedText,
                  ]}
                >
                  {role.label}
                </Text>
                <Text style={escortRoleStyles.roleDescription}>
                  {role.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={escortRoleStyles.footer}>
          <TouchableOpacity
            style={[
              escortRoleStyles.nextButton,
              !selectedRole && escortRoleStyles.disabledButton,
            ]}
            onPress={handleNext}
            disabled={!selectedRole}
          >
            <Text
              style={[
                escortRoleStyles.nextButtonText,
                !selectedRole && escortRoleStyles.disabledButtonText,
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

const escortRoleStyles = {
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
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 120,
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
    gap: 20,
  },
  roleCard: {
    backgroundColor: WHITE,
    borderRadius: 15,
    padding: 25,
    alignItems: "center" as const,
    justifyContent: "center" as const,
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
    fontSize: 40,
    marginBottom: 15,
  },
  roleTitle: {
    fontSize: 18,
    color: DARK_GRAY,
    textAlign: "center" as const,
    fontWeight: "600" as const,
    marginBottom: 8,
  },
  roleDescription: {
    fontSize: 14,
    color: GRAY,
    textAlign: "center" as const,
    lineHeight: 20,
  },
  selectedText: {
    color: PRIMARY_COLOR,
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
};

export default EscortRoleScreen;
