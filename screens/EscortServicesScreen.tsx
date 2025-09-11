import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
  Alert,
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

interface EscortServicesScreenProps {
  onComplete: () => void;
  onBack: () => void;
}

const EscortServicesScreen = ({ onComplete, onBack }: EscortServicesScreenProps) => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [tokenRate, setTokenRate] = useState<string>("");
  const { updateEscortServices } = useUser();

  const services = [
    { id: "dinner", label: "Dinner Dates", emoji: "🍽️" },
    { id: "events", label: "Social Events", emoji: "🎭" },
    { id: "companionship", label: "Companionship", emoji: "💃" },
    { id: "travel", label: "Travel Companion", emoji: "✈️" },
    { id: "business", label: "Business Events", emoji: "💼" },
    { id: "entertainment", label: "Entertainment", emoji: "🎪" },
    { id: "massage", label: "Massage Therapy", emoji: "💆" },
    { id: "personal", label: "Personal Assistant", emoji: "📋" },
  ];

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleNext = () => {
    if (selectedServices.length === 0) {
      Alert.alert("Please select at least one service");
      return;
    }
    if (!tokenRate.trim()) {
      Alert.alert("Please enter your token rate");
      return;
    }
    if (isNaN(Number(tokenRate)) || Number(tokenRate) <= 0) {
      Alert.alert("Please enter a valid token rate");
      return;
    }

    updateEscortServices({
      services: selectedServices,
      tokenRate: Number(tokenRate)
    });
    onComplete();
  };

  return (
    <View style={styles.bg}>
      <SafeAreaView style={servicesStyles.container}>
        {/* Header */}
        <View style={servicesStyles.header}>
          <TouchableOpacity style={servicesStyles.backButton} onPress={onBack}>
            <Icon name="chevron-back" size={24} color={DARK_GRAY} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView 
          style={servicesStyles.scrollContainer}
          contentContainerStyle={servicesStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={servicesStyles.title}>Your Services</Text>
          <Text style={servicesStyles.subtitle}>
            Select the services you offer and set your token rate per hour.
          </Text>

          {/* Services Grid */}
          <View style={servicesStyles.servicesContainer}>
            {services.map((service) => (
              <TouchableOpacity
                key={service.id}
                style={[
                  servicesStyles.serviceCard,
                  selectedServices.includes(service.id) && servicesStyles.selectedCard,
                ]}
                onPress={() => handleServiceToggle(service.id)}
              >
                <Text style={servicesStyles.emoji}>{service.emoji}</Text>
                <Text
                  style={[
                    servicesStyles.serviceText,
                    selectedServices.includes(service.id) && servicesStyles.selectedText,
                  ]}
                >
                  {service.label}
                </Text>
                {selectedServices.includes(service.id) && (
                  <View style={servicesStyles.checkmark}>
                    <Icon name="checkmark" size={16} color={WHITE} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Token Rate Input */}
          <View style={servicesStyles.tokenSection}>
            <Text style={servicesStyles.tokenTitle}>Token Rate per Hour</Text>
            <Text style={servicesStyles.tokenSubtitle}>
              Set your hourly rate in tokens
            </Text>
            <View style={servicesStyles.tokenInputContainer}>
              <TextInput
                style={servicesStyles.tokenInput}
                value={tokenRate}
                onChangeText={setTokenRate}
                placeholder="0"
                keyboardType="numeric"
                placeholderTextColor={GRAY}
              />
              <Text style={servicesStyles.tokenUnit}>tokens/hour</Text>
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={servicesStyles.footer}>
          <TouchableOpacity
            style={[
              servicesStyles.nextButton,
              (selectedServices.length === 0 || !tokenRate.trim()) && servicesStyles.disabledButton,
            ]}
            onPress={handleNext}
            disabled={selectedServices.length === 0 || !tokenRate.trim()}
          >
            <Text
              style={[
                servicesStyles.nextButtonText,
                (selectedServices.length === 0 || !tokenRate.trim()) && servicesStyles.disabledButtonText,
              ]}
            >
              Complete Setup
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const servicesStyles = {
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
    marginBottom: 30,
    lineHeight: 24,
    textAlign: "left" as const,
  },
  servicesContainer: {
    flexDirection: "row" as const,
    flexWrap: "wrap" as const,
    justifyContent: "space-between" as const,
    marginBottom: 40,
  },
  serviceCard: {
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
    position: "relative" as const,
  },
  selectedCard: {
    borderColor: PRIMARY_COLOR,
    backgroundColor: "#F8F6FF",
  },
  emoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  serviceText: {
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
  checkmark: {
    position: "absolute" as const,
    top: 10,
    right: 10,
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  tokenSection: {
    backgroundColor: WHITE,
    borderRadius: 15,
    padding: 25,
    elevation: 2,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowColor: "#000",
    shadowOffset: { height: 2, width: 0 },
  },
  tokenTitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: DARK_GRAY,
    marginBottom: 5,
  },
  tokenSubtitle: {
    fontSize: 14,
    color: GRAY,
    marginBottom: 20,
  },
  tokenInputContainer: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    borderWidth: 2,
    borderColor: "#E5E5E5",
    borderRadius: 10,
    paddingHorizontal: 15,
    backgroundColor: "#F9F9F9",
  },
  tokenInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600" as const,
    color: DARK_GRAY,
    paddingVertical: 15,
    textAlign: "center" as const,
  },
  tokenUnit: {
    fontSize: 14,
    color: GRAY,
    fontWeight: "500" as const,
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

export default EscortServicesScreen;
