import React, { useState } from "react";
import { View, Text, Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { 
  Home, 
  Matches, 
  Messages, 
  Profile, 
  LoadingScreen, 
  LoginScreen, 
  SignupScreen,
  OnboardingScreen,
  InterestsScreen,
  PhotoUploadScreen,
  EditProfile,
  DetailedProfile,
  Settings,
  ChatScreen,
  LikesScreen,
  EscortRoleScreen,
  EscortServicesScreen
} from "./screens";
import WelcomeScreen from "./screens/WelcomeScreen";
import LoginScreenReal from "./screens/LoginScreenReal";
import { UserProvider, useUser } from "./context/UserContext";
import ApiService from "./services/ApiService";
import { PRIMARY_COLOR, DARK_GRAY, BLACK, WHITE } from "./assets/styles";
import TabBarIcon from "./components/TabBarIcon";
import { Icon } from "./components";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const AppContent = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<"looking-for" | "escort-role" | "escort-services" | "interests" | "photos" | "complete">("complete");
  const [currentAuthScreen, setCurrentAuthScreen] = useState<"welcome" | "login" | "signup" | "loginReal" | "signupReal">("welcome");
  const { createUserProfile, currentUser } = useUser();

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleRealLogin = () => {
    setIsAuthenticated(true);
  };

  const handleSignup = async (userData: {
    name: string;
    email: string;
    password: string;
    dateOfBirth: string;
    phoneNumber: string;
    gender: string;
    genderPreference: string;
    termsAccepted: boolean;
  }) => {
    console.log('handleSignup called in App.tsx with data:', userData);
    
    try {
      // Register user with API
      const response = await ApiService.register({
        name: userData.name,
        email: userData.email,
        password: userData.password,
        dateOfBirth: userData.dateOfBirth,
        phoneNumber: userData.phoneNumber,
        gender: userData.gender,
        genderPreference: userData.genderPreference
      });

      if (response.success) {
        console.log('Registration successful:', response.data);
        
        // Create user profile with the signup data
        createUserProfile({
          name: userData.name,
          email: userData.email,
          dateOfBirth: userData.dateOfBirth,
          phoneNumber: userData.phoneNumber,
          gender: userData.gender,
          genderPreference: userData.genderPreference
        });
        
        // Start onboarding flow
        setOnboardingStep("looking-for");
        console.log('Successfully set onboarding step to looking-for');
      } else {
        Alert.alert("Registration Failed", response.error || "An error occurred during registration");
      }
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert("Registration Failed", "An error occurred during registration");
    }
  };

  const handleRealSignup = () => {
    console.log('handleRealSignup: Starting onboarding flow');
    setOnboardingStep("looking-for");
  };

  const switchToWelcome = () => {
    setCurrentAuthScreen("welcome");
  };

  const switchToLoginReal = () => {
    setCurrentAuthScreen("loginReal");
  };

  const switchToSignupReal = () => {
    setCurrentAuthScreen("signupReal");
  };

  const handleLookingForComplete = (datingGoal: string) => {
    console.log('=== ESCORT FLOW DEBUG ===');
    console.log('handleLookingForComplete called with datingGoal:', datingGoal);
    console.log('Current user:', currentUser);
    console.log('Current user dating goal:', currentUser?.datingGoal);
    console.log('Comparison result:', datingGoal === 'escort');
    console.log('========================');
    
    // Check if user selected escort option
    if (datingGoal === 'escort') {
      console.log('🔴 ESCORT FLOW: User selected escort, navigating to escort-role screen');
      setOnboardingStep("escort-role");
    } else {
      console.log('🔵 NORMAL FLOW: User did not select escort, navigating to interests screen');
      setOnboardingStep("interests");
    }
  };

  const handleEscortRoleComplete = () => {
    console.log('🔴 ESCORT FLOW: handleEscortRoleComplete called');
    console.log('Current user escort role:', currentUser?.escortProfile?.role);
    
    // If user is an escort, show services screen
    if (currentUser?.escortProfile?.role === 'escort') {
      console.log('🔴 ESCORT FLOW: User is an escort, navigating to services screen');
      setOnboardingStep("escort-services");
    } else {
      console.log('🔴 ESCORT FLOW: User is looking for escort, skipping to photos');
      // If user is looking for escort, skip to photos
      setOnboardingStep("photos");
    }
  };

  const handleEscortServicesComplete = () => {
    console.log('🔴 ESCORT FLOW: handleEscortServicesComplete called');
    setOnboardingStep("photos");
  };

  const handleInterestsComplete = () => {
    setOnboardingStep("photos");
  };

  const handlePhotosComplete = () => {
    console.log('Photos onboarding completed - user profile setup complete');
    console.log('Setting onboarding complete and user authenticated');
    setOnboardingStep("complete");
    setIsAuthenticated(true);
  };

  const switchToSignup = () => {
    setCurrentAuthScreen("signup");
  };

  const switchToLogin = () => {
    setCurrentAuthScreen("login");
  };

  // Show loading screen first
  if (isLoading) {
    return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
  }

  // Show auth screens if not authenticated
  if (!isAuthenticated) {
    console.log('🎯 ONBOARDING: Current step:', onboardingStep);
    
    // Show onboarding screens after signup (but before main app)
    if (onboardingStep === "looking-for") {
      console.log('🎯 ONBOARDING: Rendering OnboardingScreen');
      return <OnboardingScreen onComplete={handleLookingForComplete} />;
    }

    if (onboardingStep === "escort-role") {
      console.log('🎯 ONBOARDING: Rendering EscortRoleScreen');
      return (
        <EscortRoleScreen 
          onComplete={handleEscortRoleComplete}
          onBack={() => setOnboardingStep("looking-for")}
        />
      );
    }

    if (onboardingStep === "escort-services") {
      console.log('🎯 ONBOARDING: Rendering EscortServicesScreen');
      return (
        <EscortServicesScreen 
          onComplete={handleEscortServicesComplete}
          onBack={() => setOnboardingStep("escort-role")}
        />
      );
    }

    if (onboardingStep === "interests") {
      console.log('🎯 ONBOARDING: Rendering InterestsScreen');
      return <InterestsScreen onComplete={handleInterestsComplete} />;
    }

    if (onboardingStep === "photos") {
      console.log('🎯 ONBOARDING: Rendering PhotoUploadScreen');
      return <PhotoUploadScreen onComplete={handlePhotosComplete} />;
    }

    // Show welcome screen first
    if (currentAuthScreen === "welcome") {
      const mockNavigation = {
        navigate: (screen: string) => {
          console.log('App.tsx: Navigation called with screen:', screen);
          if (screen === 'Login') switchToLoginReal();
          if (screen === 'Signup') switchToSignupReal();
          if (screen === 'LoginScreenReal') switchToLoginReal();
          if (screen === 'SignupScreenReal') switchToSignupReal();
          if (screen === 'MainApp') handleRealLogin();
        },
        replace: (screen: string) => {
          if (screen === 'MainApp') handleRealLogin();
          if (screen === 'Main') handleRealLogin();
        }
      };
      return <WelcomeScreen navigation={mockNavigation} />;
    }

    // Show real login screen
    if (currentAuthScreen === "loginReal") {
      const mockNavigation = {
        navigate: (screen: string) => {
          if (screen === 'Signup') switchToSignupReal();
          if (screen === 'Welcome') switchToWelcome();
          if (screen === 'Main') handleRealLogin();
          if (screen === 'SignupScreenReal') switchToSignupReal();
          if (screen === 'MainApp') handleRealLogin();
        },
        replace: (screen: string) => {
          if (screen === 'MainApp') handleRealLogin();
          if (screen === 'Main') handleRealLogin();
        },
        goBack: switchToWelcome
      };
      return <LoginScreenReal navigation={mockNavigation} />;
    }

    // Show real signup screen
    if (currentAuthScreen === "signupReal") {
      return (
        <SignupScreen 
          onSignup={handleSignup} 
          onSwitchToLogin={switchToLoginReal} 
        />
      );
    }

    // Show login/signup screens (legacy)
    if (currentAuthScreen === "login") {
      return (
        <LoginScreen 
          onLogin={handleLogin} 
          onSwitchToSignup={switchToSignup} 
        />
      );
    } else {
      return (
        <SignupScreen 
          onSignup={handleSignup} 
          onSwitchToLogin={switchToLogin} 
        />
      );
    }
  }

  // Show main app if authenticated
  const TabNavigator = () => (
    // @ts-ignore
    <Tab.Navigator
      tabBarOptions={{
        showLabel: false,
        activeTintColor: PRIMARY_COLOR,
        inactiveTintColor: DARK_GRAY,
        labelStyle: {
          fontSize: 14,
          textTransform: "uppercase",
          paddingTop: 10,
        },
        style: {
          backgroundColor: WHITE,
          borderTopWidth: 0,
          marginBottom: 0,
          shadowOpacity: 0.05,
          shadowRadius: 10,
          shadowColor: BLACK,
          shadowOffset: { height: 0, width: 0 },
        },
      }}
    >
      <Tab.Screen
        name="Explore"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              focused={focused}
              iconName="search"
              text="Explore"
            />
          ),
        }}
      />

      <Tab.Screen
        name="Matches"
        component={Matches}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              focused={focused}
              iconName="heart"
              text="Matches"
            />
          ),
        }}
      />

      <Tab.Screen
        name="Likes"
        component={LikesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{alignItems: 'center'}}>
              <Icon 
                name="thumbs-up-outline" 
                size={16} 
                color={focused ? "#FF4458" : "#FF4458"} 
              />
              <Text style={{
                fontSize: 10,
                marginTop: 2,
                color: focused ? "#FF4458" : "#FF4458"
              }}>
                Likes
              </Text>
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="Chat"
        component={Messages}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              focused={focused}
              iconName="chatbubble"
              text="Chat"
            />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon
              focused={focused}
              iconName="person"
              text="Profile"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );

  return (
    <NavigationContainer>
      {/* @ts-ignore */}
      <Stack.Navigator>
        <Stack.Screen
          name="Tab"
          component={TabNavigator as any}
          options={{ headerShown: false, animationEnabled: false }}
        />
        <Stack.Screen
          name="EditProfile"
          component={EditProfile}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="DetailedProfile"
          component={DetailedProfile}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Settings"
          component={Settings}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ChatScreen"
          component={ChatScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const App = () => {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
};

export default App;
