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
} from "react-native";
import Icon from "../components/Icon";
import styles, {
  PRIMARY_COLOR,
  SECONDARY_COLOR,
  WHITE,
  DARK_GRAY,
  GRAY,
} from "../assets/styles";

interface LoginScreenProps {
  onLogin: () => void;
  onSwitchToSignup: () => void;
}

const LoginScreen = ({ onLogin, onSwitchToSignup }: LoginScreenProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Simple validation - no restrictions for testing
    if (email.trim() && password.trim()) {
      onLogin();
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
        <View style={authStyles.container}>
          {/* Header */}
          <View style={authStyles.header}>
            <Text style={authStyles.logo}>Smashy</Text>
            <Text style={authStyles.subtitle}>Welcome back!</Text>
          </View>

          {/* Form */}
          <View style={authStyles.form}>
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

            <TouchableOpacity style={authStyles.loginButton} onPress={handleLogin}>
              <Text style={authStyles.loginButtonText}>Sign In</Text>
            </TouchableOpacity>

            <TouchableOpacity style={authStyles.forgotPassword}>
              <Text style={authStyles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={authStyles.footer}>
            <Text style={authStyles.footerText}>Don't have an account?</Text>
            <TouchableOpacity onPress={onSwitchToSignup}>
              <Text style={authStyles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

const authStyles = {
  container: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: "center",
  },
  header: {
    alignItems: "center" as const,
    marginBottom: 50,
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
    marginBottom: 40,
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
  loginButton: {
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 25,
    height: 50,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    marginTop: 20,
    elevation: 3,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowColor: PRIMARY_COLOR,
    shadowOffset: { height: 5, width: 0 },
  },
  loginButtonText: {
    color: WHITE,
    fontSize: 18,
    fontWeight: "600" as const,
  },
  forgotPassword: {
    alignItems: "center" as const,
    marginTop: 20,
  },
  forgotPasswordText: {
    color: GRAY,
    fontSize: 14,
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
  signupLink: {
    color: PRIMARY_COLOR,
    fontSize: 16,
    fontWeight: "600" as const,
  },
};

export default LoginScreen;
