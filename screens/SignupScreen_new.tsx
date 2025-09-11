import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
} from "react-native";
import Icon from "../components/Icon";
import styles, {
  PRIMARY_COLOR,
  SECONDARY_COLOR,
  WHITE,
  DARK_GRAY,
  GRAY,
} from "../assets/styles";

interface SignupScreenProps {
  onSignup: () => void;
  onSwitchToLogin: () => void;
}

const SignupScreen = ({ onSignup, onSwitchToLogin }: SignupScreenProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");

  const handleSignup = () => {
    // Simple validation - no restrictions for testing
    if (name.trim() && email.trim() && password.trim() && age.trim()) {
      onSignup();
    } else {
      Alert.alert("Error", "Please fill in all fields");
    }
  };

  return (
    <ImageBackground
      source={require("../assets/images/bg.png")}
      style={styles.bg}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={authStyles.container}>
            <View style={authStyles.header}>
              <Text style={authStyles.logo}>Smashy</Text>
              <Text style={authStyles.subtitle}>Create your account</Text>
            </View>

            <View style={authStyles.form}>
              <View style={authStyles.inputContainer}>
                <Icon
                  name="person-outline"
                  size={20}
                  color={GRAY}
                  style={authStyles.inputIcon}
                />
                <TextInput
                  style={authStyles.input}
                  placeholder="Full Name"
                  placeholderTextColor={GRAY}
                  value={name}
                  onChangeText={setName}
                />
              </View>

              <View style={authStyles.inputContainer}>
                <Icon
                  name="mail-outline"
                  size={20}
                  color={GRAY}
                  style={authStyles.inputIcon}
                />
                <TextInput
                  style={authStyles.input}
                  placeholder="Email"
                  placeholderTextColor={GRAY}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={authStyles.inputContainer}>
                <Icon
                  name="calendar-outline"
                  size={20}
                  color={GRAY}
                  style={authStyles.inputIcon}
                />
                <TextInput
                  style={authStyles.input}
                  placeholder="Age"
                  placeholderTextColor={GRAY}
                  value={age}
                  onChangeText={setAge}
                  keyboardType="numeric"
                />
              </View>

              <View style={authStyles.inputContainer}>
                <Icon
                  name="lock-closed-outline"
                  size={20}
                  color={GRAY}
                  style={authStyles.inputIcon}
                />
                <TextInput
                  style={authStyles.input}
                  placeholder="Password"
                  placeholderTextColor={GRAY}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>

              <TouchableOpacity style={authStyles.signupButton} onPress={handleSignup}>
                <Text style={authStyles.signupButtonText}>Create Account</Text>
              </TouchableOpacity>

              <View style={authStyles.termsContainer}>
                <Text style={authStyles.termsText}>
                  By signing up, you agree to our Terms of Service and Privacy Policy
                </Text>
              </View>
            </View>

            <View style={authStyles.footer}>
              <Text style={authStyles.footerText}>Already have an account?</Text>
              <TouchableOpacity onPress={onSwitchToLogin}>
                <Text style={authStyles.loginLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

const authStyles = {
  container: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: "center" as const,
    paddingVertical: 50,
  },
  header: {
    alignItems: "center" as const,
    marginBottom: 40,
  },
  logo: {
    fontSize: 48,
    fontWeight: "bold" as const,
    color: PRIMARY_COLOR,
    marginBottom: 10,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  subtitle: {
    fontSize: 18,
    color: DARK_GRAY,
    fontWeight: "300" as const,
  },
  form: {
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    backgroundColor: WHITE,
    borderRadius: 25,
    marginBottom: 20,
    paddingHorizontal: 20,
    elevation: 2,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowColor: "#000",
    shadowOffset: { height: 2, width: 0 },
  },
  inputIcon: {
    marginRight: 15,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: DARK_GRAY,
  },
  signupButton: {
    backgroundColor: SECONDARY_COLOR,
    borderRadius: 25,
    height: 50,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    marginTop: 20,
    elevation: 3,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowColor: SECONDARY_COLOR,
    shadowOffset: { height: 5, width: 0 },
  },
  signupButtonText: {
    color: WHITE,
    fontSize: 18,
    fontWeight: "600" as const,
  },
  termsContainer: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
  termsText: {
    color: GRAY,
    fontSize: 12,
    textAlign: "center" as const,
    lineHeight: 18,
  },
  footer: {
    flexDirection: "row" as const,
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  footerText: {
    color: DARK_GRAY,
    fontSize: 16,
    marginRight: 5,
  },
  loginLink: {
    color: PRIMARY_COLOR,
    fontSize: 16,
    fontWeight: "600" as const,
  },
};

export default SignupScreen;
