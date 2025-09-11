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
  Modal,
  FlatList,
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
  onSignup: (userData: {
    name: string;
    email: string;
    password: string;
    dateOfBirth: string;
    phoneNumber: string;
    gender: string;
    genderPreference: string;
    termsAccepted: boolean;
  }) => void;
  onSwitchToLogin: () => void;
}

const SignupScreen = ({ onSignup, onSwitchToLogin }: SignupScreenProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [countryCode, setCountryCode] = useState("+1"); // Default to US
  const [phoneNumber, setPhoneNumber] = useState("");
  const [gender, setGender] = useState("");
  const [genderPreference, setGenderPreference] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Common country codes for selection
  const countryCodes = [
    { code: "+1", country: "US/CA", flag: "🇺🇸" },
    { code: "+44", country: "UK", flag: "🇬🇧" },
    { code: "+254", country: "KE", flag: "🇰🇪" },
    { code: "+234", country: "NG", flag: "🇳🇬" },
    { code: "+27", country: "ZA", flag: "🇿🇦" },
    { code: "+91", country: "IN", flag: "🇮🇳" },
    { code: "+86", country: "CN", flag: "🇨🇳" },
    { code: "+49", country: "DE", flag: "🇩🇪" },
    { code: "+33", country: "FR", flag: "🇫🇷" },
    { code: "+81", country: "JP", flag: "🇯🇵" },
  ];

  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const handleSignup = () => {
    console.log('Signup button pressed');
    
    // Create dateOfBirth from separate fields
    const dateOfBirth = `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`;
    console.log('Data:', { name, email, dateOfBirth, phoneNumber, gender, genderPreference, termsAccepted });
    
    // Validation
    if (!name.trim()) {
      Alert.alert("Error", "Please enter your full name");
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }
    if (!password.trim() || password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters long");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
    if (!day.trim() || !month.trim() || !year.trim()) {
      Alert.alert("Error", "Please enter your complete date of birth");
      return;
    }
    if (!phoneNumber.trim()) {
      Alert.alert("Error", "Please enter your phone number");
      return;
    }
    if (!gender) {
      Alert.alert("Error", "Please select your gender");
      return;
    }
    if (!genderPreference) {
      Alert.alert("Error", "Please select who you're looking for");
      return;
    }
    if (!termsAccepted) {
      Alert.alert("Error", "Please accept the Terms and Conditions to continue");
      return;
    }

    // Validate date values
    const dayNum = parseInt(day);
    const monthNum = parseInt(month);
    const yearNum = parseInt(year);
    
    if (dayNum < 1 || dayNum > 31) {
      Alert.alert("Error", "Please enter a valid day (1-31)");
      return;
    }
    if (monthNum < 1 || monthNum > 12) {
      Alert.alert("Error", "Please enter a valid month (1-12)");
      return;
    }
    if (yearNum < 1900 || yearNum > new Date().getFullYear()) {
      Alert.alert("Error", "Please enter a valid year");
      return;
    }

    // Calculate age from date of birth
    const today = new Date();
    const birthDate = new Date(yearNum, monthNum - 1, dayNum);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const finalAge = (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) ? age - 1 : age;

    if (finalAge < 18) {
      Alert.alert("Error", "You must be at least 18 years old to use this app");
      return;
    }

    console.log('All validation passed, calling onSignup');
    onSignup({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password,
      dateOfBirth: dateOfBirth,
      phoneNumber: `${countryCode}${phoneNumber.trim()}`, // Include country code
      gender: gender,
      genderPreference: genderPreference,
      termsAccepted: termsAccepted
    });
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
                  name="lock-closed-outline"
                  size={20}
                  color={GRAY}
                  style={authStyles.inputIcon}
                />
                <TextInput
                  style={authStyles.input}
                  placeholder="Password (min 6 characters)"
                  placeholderTextColor={GRAY}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity 
                  onPress={() => setShowPassword(!showPassword)}
                  style={authStyles.eyeIcon}
                >
                  <Icon
                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color={GRAY}
                  />
                </TouchableOpacity>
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
                  placeholder="Confirm Password"
                  placeholderTextColor={GRAY}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                />
                <TouchableOpacity 
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={authStyles.eyeIcon}
                >
                  <Icon
                    name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color={GRAY}
                  />
                </TouchableOpacity>
              </View>

              {/* Date of Birth Section */}
              <View style={authStyles.sectionContainer}>
                <Text style={authStyles.sectionTitle}>Date of Birth:</Text>
                <View style={authStyles.dateRow}>
                  <View style={authStyles.dateInputContainer}>
                    <TextInput
                      style={authStyles.dateInput}
                      placeholder="DD"
                      placeholderTextColor={GRAY}
                      value={day}
                      onChangeText={setDay}
                      keyboardType="numeric"
                      maxLength={2}
                    />
                  </View>
                  <Text style={authStyles.dateSeparator}>/</Text>
                  <View style={authStyles.dateInputContainer}>
                    <TextInput
                      style={authStyles.dateInput}
                      placeholder="MM"
                      placeholderTextColor={GRAY}
                      value={month}
                      onChangeText={setMonth}
                      keyboardType="numeric"
                      maxLength={2}
                    />
                  </View>
                  <Text style={authStyles.dateSeparator}>/</Text>
                  <View style={[authStyles.dateInputContainer, { flex: 2 }]}>
                    <TextInput
                      style={authStyles.dateInput}
                      placeholder="YYYY"
                      placeholderTextColor={GRAY}
                      value={year}
                      onChangeText={setYear}
                      keyboardType="numeric"
                      maxLength={4}
                    />
                  </View>
                </View>
              </View>

              {/* Phone Number Section with Country Code */}
              <View style={[authStyles.inputContainer, { marginTop: 25 }]}>
                <Icon
                  name="call-outline"
                  size={20}
                  color={GRAY}
                  style={authStyles.inputIcon}
                />
                <TouchableOpacity 
                  style={authStyles.countryCodeButton}
                  onPress={() => setShowCountryPicker(true)}
                >
                  <Text style={authStyles.countryCodeText}>
                    {countryCodes.find(c => c.code === countryCode)?.flag} {countryCode}
                  </Text>
                  <Icon name="chevron-down" size={16} color={GRAY} />
                </TouchableOpacity>
                <TextInput
                  style={[authStyles.input, { marginLeft: 10 }]}
                  placeholder="Phone Number"
                  placeholderTextColor={GRAY}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  keyboardType="phone-pad"
                />
              </View>

              {/* Gender Selection */}
              <View style={authStyles.sectionContainer}>
                <Text style={authStyles.sectionTitle}>I am a:</Text>
                <View style={authStyles.optionRow}>
                  <TouchableOpacity
                    style={[authStyles.optionButton, gender === 'male' && authStyles.optionButtonSelected]}
                    onPress={() => setGender('male')}
                  >
                    <Text style={[authStyles.optionText, gender === 'male' && authStyles.optionTextSelected]}>
                      Male
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[authStyles.optionButton, gender === 'female' && authStyles.optionButtonSelected]}
                    onPress={() => setGender('female')}
                  >
                    <Text style={[authStyles.optionText, gender === 'female' && authStyles.optionTextSelected]}>
                      Female
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[authStyles.optionButton, gender === 'other' && authStyles.optionButtonSelected]}
                    onPress={() => setGender('other')}
                  >
                    <Text style={[authStyles.optionText, gender === 'other' && authStyles.optionTextSelected]}>
                      Other
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Gender Preference Selection */}
              <View style={authStyles.sectionContainer}>
                <Text style={authStyles.sectionTitle}>Looking for:</Text>
                <View style={authStyles.optionRow}>
                  <TouchableOpacity
                    style={[authStyles.optionButton, genderPreference === 'male' && authStyles.optionButtonSelected]}
                    onPress={() => setGenderPreference('male')}
                  >
                    <Text style={[authStyles.optionText, genderPreference === 'male' && authStyles.optionTextSelected]}>
                      Men
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[authStyles.optionButton, genderPreference === 'female' && authStyles.optionButtonSelected]}
                    onPress={() => setGenderPreference('female')}
                  >
                    <Text style={[authStyles.optionText, genderPreference === 'female' && authStyles.optionTextSelected]}>
                      Women
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[authStyles.optionButton, genderPreference === 'both' && authStyles.optionButtonSelected]}
                    onPress={() => setGenderPreference('both')}
                  >
                    <Text style={[authStyles.optionText, genderPreference === 'both' && authStyles.optionTextSelected]}>
                      Both
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Terms and Conditions */}
              <TouchableOpacity 
                style={authStyles.termsCheckbox}
                onPress={() => setTermsAccepted(!termsAccepted)}
              >
                <View style={[authStyles.checkbox, termsAccepted && authStyles.checkboxSelected]}>
                  {termsAccepted && (
                    <Icon name="checkmark" size={16} color={WHITE} />
                  )}
                </View>
                <Text style={authStyles.termsText}>
                  I agree to the{' '}
                  <Text 
                    style={authStyles.termsLink}
                    onPress={() => Alert.alert("Terms & Privacy", "Terms of Service and Privacy Policy details would be shown here.")}
                  >
                    Terms of Service and Privacy Policy
                  </Text>
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={authStyles.signupButton} onPress={handleSignup}>
                <Text style={authStyles.signupButtonText}>Create Account</Text>
              </TouchableOpacity>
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

        {/* Country Code Picker Modal */}
        <Modal
          visible={showCountryPicker}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowCountryPicker(false)}
        >
          <View style={authStyles.modalOverlay}>
            <View style={authStyles.modalContent}>
              <View style={authStyles.modalHeader}>
                <Text style={authStyles.modalTitle}>Select Country Code</Text>
                <TouchableOpacity 
                  onPress={() => setShowCountryPicker(false)}
                  style={authStyles.closeButton}
                >
                  <Icon name="close" size={24} color={DARK_GRAY} />
                </TouchableOpacity>
              </View>
              <FlatList
                data={countryCodes}
                keyExtractor={(item) => item.code}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={authStyles.countryItem}
                    onPress={() => {
                      setCountryCode(item.code);
                      setShowCountryPicker(false);
                    }}
                  >
                    <Text style={authStyles.countryFlag}>{item.flag}</Text>
                    <Text style={authStyles.countryName}>{item.country}</Text>
                    <Text style={authStyles.countryCodeItem}>{item.code}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        </Modal>
      </ImageBackground>
    );
  };const authStyles = {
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
  eyeIcon: {
    padding: 10,
    marginLeft: 10,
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
    color: DARK_GRAY,
    fontSize: 14,
    lineHeight: 18,
    marginLeft: 10,
    flex: 1,
  },
  termsLink: {
    color: PRIMARY_COLOR,
    textDecorationLine: 'underline' as const,
  },
  termsCheckbox: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    marginTop: 20,
    paddingHorizontal: 5,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: GRAY,
    borderRadius: 4,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    backgroundColor: WHITE,
  },
  checkboxSelected: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  sectionContainer: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: DARK_GRAY,
    marginBottom: 10,
  },
  dateRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "space-between" as const,
  },
  dateInputContainer: {
    flex: 1,
    backgroundColor: WHITE,
    borderRadius: 25,
    paddingHorizontal: 20,
    elevation: 2,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowColor: "#000",
    shadowOffset: { height: 2, width: 0 },
  },
  dateInput: {
    height: 50,
    fontSize: 16,
    color: DARK_GRAY,
    textAlign: "center" as const,
  },
  dateSeparator: {
    fontSize: 20,
    fontWeight: "bold" as const,
    color: DARK_GRAY,
    marginHorizontal: 10,
  },
  optionRow: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    gap: 10,
  },
  optionButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderWidth: 2,
    borderColor: GRAY,
    borderRadius: 25,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    backgroundColor: WHITE,
  },
  optionButtonSelected: {
    borderColor: PRIMARY_COLOR,
    backgroundColor: PRIMARY_COLOR,
  },
  optionText: {
    fontSize: 14,
    fontWeight: "500" as const,
    color: DARK_GRAY,
  },
  optionTextSelected: {
    color: WHITE,
  },
  countryCodeButton: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
    marginRight: 10,
  },
  countryCodeText: {
    fontSize: 16,
    color: DARK_GRAY,
    marginRight: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  modalContent: {
    backgroundColor: WHITE,
    borderRadius: 20,
    padding: 20,
    width: "80%",
    maxHeight: "70%",
  },
  modalHeader: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: DARK_GRAY,
  },
  closeButton: {
    padding: 5,
  },
  countryItem: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  countryFlag: {
    fontSize: 24,
    marginRight: 15,
  },
  countryName: {
    flex: 1,
    fontSize: 16,
    color: DARK_GRAY,
  },
  countryCodeItem: {
    fontSize: 16,
    color: PRIMARY_COLOR,
    fontWeight: "500" as const,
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
