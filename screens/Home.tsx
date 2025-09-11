import React, { useState, useEffect } from "react";
import { View, Alert, Text, Animated, TouchableOpacity } from "react-native";
import CardStack, { Card } from "react-native-card-stack-swiper";
import { City, Filters, CardItem } from "../components";
import styles, { PRIMARY_COLOR, SECONDARY_COLOR, WHITE } from "../assets/styles";
import DEMO from "../assets/data/demo";
import MatchingService from "../services/MatchingService";
import ApiService from "../services/ApiService";
import { useUser } from "../context/UserContext";
import { DataT } from "../types";

interface HomeProps {
  navigation: any;
}

const Home: React.FC<HomeProps> = ({ navigation }) => {
  const [swiper, setSwiper] = useState<CardStack | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeAction, setSwipeAction] = useState<string | null>(null);
  const [swipeAnimation] = useState(new Animated.Value(0));
  const [matchedProfiles, setMatchedProfiles] = useState<DataT[]>([]);
  const [isLoadingProfiles, setIsLoadingProfiles] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  const { currentUser } = useUser();

  // Load profiles from API or demo data
  useEffect(() => {
    loadProfiles();
  }, []); 

  // Refresh profiles every 30 seconds when app is active
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isLoadingProfiles && !refreshing) {
        console.log("🔄 Auto-refreshing profiles...");
        loadProfiles();
      }
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [isLoadingProfiles, refreshing]);

  const refreshProfiles = async () => {
    setRefreshing(true);
    await loadProfiles();
    setRefreshing(false);
  };

  const loadProfiles = async () => {
    console.log("Home: Loading profiles...");
    console.log("Home: Current user:", currentUser);
    console.log("Home: User has datingGoal:", !!currentUser?.datingGoal);
    console.log("Home: User has interests:", !!currentUser?.interests);
    console.log("Home: User has preferences:", !!currentUser?.preferences);
    
    setIsLoadingProfiles(true);
    
    try {
      // Try to get profiles from API first
      const response = await ApiService.getDiscoverProfiles(20);
      
      if (response.success && response.data?.profiles?.length > 0) {
        // Convert API profiles to DataT format
        const apiProfiles = response.data.profiles.map((profile: any) => ({
          id: profile._id,
          name: profile.name,
          age: profile.age.toString(),
          isOnline: profile.lastActive ? new Date(profile.lastActive) > new Date(Date.now() - 15 * 60 * 1000) : false,
          match: "0", // Will be calculated
          description: profile.bio || "No bio available",
          message: "",
          image: profile.photos?.[0]?.url || require("../assets/images/01.jpg"),
          images: profile.photos?.map((p: any) => p.url) || [require("../assets/images/01.jpg")],
          distance: `${Math.floor(Math.random() * 20) + 1} km away`, // Temporary, should come from API
          datingGoal: profile.lookingFor,
          interests: profile.interests || [],
          lifestyle: {
            smoker: profile.lifestyle?.smoking === 'Yes',
            drinker: profile.lifestyle?.drinking === 'Socially' || profile.lifestyle?.drinking === 'Yes',
            pets: profile.lifestyle?.pets !== 'No pets',
            children: profile.basics?.familyPlans?.includes('Have') || false,
            education: profile.education,
            jobTitle: profile.jobTitle
          },
          detailedInfo: {
            height: profile.height,
            languages: profile.languages || ['English'],
            zodiac: profile.basics?.zodiac,
            education: profile.education,
            familyPlans: profile.basics?.familyPlans,
            personalityType: profile.basics?.personalityType,
            communicationStyle: profile.basics?.communicationStyle,
            loveStyle: profile.basics?.loveStyle,
            workout: profile.lifestyle?.workout,
            dietaryPreference: profile.lifestyle?.dietaryPreference,
            socialMedia: profile.lifestyle?.socialMedia,
            sleepingHabits: profile.lifestyle?.sleepingHabits,
            location: profile.city,
            jobTitle: profile.jobTitle,
            company: profile.company,
            school: profile.school
          }
        }));

        // Filter profiles based on escort preferences
        let filteredProfiles = apiProfiles;
        if (currentUser?.datingGoal === 'escort') {
          // Only show escort profiles to users who selected escort option
          filteredProfiles = apiProfiles.filter(profile => profile.datingGoal === 'Escort');
        } else {
          // Hide escort profiles from non-escort users
          filteredProfiles = apiProfiles.filter(profile => profile.datingGoal !== 'Escort');
        }

        if (currentUser && currentUser.datingGoal && currentUser.interests && currentUser.preferences) {
          const currentUserAsDataT: DataT = {
            ...currentUser,
            isOnline: true,
            match: "0",
            description: "",
            message: "",
            image: null,
            distance: "0 km away"
          };

          const sortedMatches = MatchingService.getCompatibleMatches(
            currentUserAsDataT,
            filteredProfiles,
            30 // Minimum compatibility threshold
          );

          console.log("API Matches sorted by compatibility:");
          sortedMatches.forEach(match => {
            console.log(`${match.name}: ${match.match}% compatible`);
          });

          setMatchedProfiles(sortedMatches);
        } else {
          setMatchedProfiles(filteredProfiles);
        }
      } else {
        // Fallback to demo data
        console.log("No API profiles found, using demo data");
        
        // Filter demo profiles based on escort preferences
        let filteredDemoProfiles = DEMO;
        if (currentUser?.datingGoal === 'escort') {
          // Only show escort profiles to users who selected escort option
          filteredDemoProfiles = DEMO.filter(profile => profile.datingGoal === 'escort');
        } else {
          // Hide escort profiles from non-escort users
          filteredDemoProfiles = DEMO.filter(profile => profile.datingGoal !== 'escort');
        }
        
        if (currentUser && currentUser.datingGoal && currentUser.interests && currentUser.preferences) {
          const currentUserAsDataT: DataT = {
            ...currentUser,
            isOnline: true,
            match: "0",
            description: "",
            message: "",
            image: null,
            distance: "0 km away"
          };

          const sortedMatches = MatchingService.getCompatibleMatches(
            currentUserAsDataT,
            filteredDemoProfiles,
            30 // Minimum compatibility threshold
          );

          console.log("Demo Matches sorted by compatibility:");
          sortedMatches.forEach(match => {
            console.log(`${match.name}: ${match.match}% compatible`);
            console.log(MatchingService.getMatchExplanation(currentUserAsDataT, match));
            console.log("---");
          });

          setMatchedProfiles(sortedMatches);
        } else {
          // Fallback: show filtered demo profiles if user is not properly set up
          console.log("Current user not set up, showing filtered demo profiles");
          setMatchedProfiles(filteredDemoProfiles);
        }
      }
    } catch (error) {
      console.error("Error loading profiles:", error);
      // Fallback to demo data on error
      setMatchedProfiles(DEMO);
    } finally {
      setIsLoadingProfiles(false);
    }
  };

  const showSwipeAnimation = (action: string) => {
    setSwipeAction(action);
    swipeAnimation.setValue(0);
    
    Animated.sequence([
      Animated.timing(swipeAnimation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(swipeAnimation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setSwipeAction(null);
    });
  };

  const handleProfilePress = (profile: any) => {
    navigation.navigate('DetailedProfile', { profile });
  };

  const handleSuperLike = async (profile: any) => {
    console.log(`Super liked ${profile.name}!`);
    showSwipeAnimation('superlike');
    
    try {
      // Send super like to API
      const response = await ApiService.swipe(profile.id, 'superlike');
      if (response.success && response.data?.isMatch) {
        Alert.alert("It's a Match! 🎉", `You and ${profile.name} liked each other!`);
        // Navigate to match screen or show match modal
      }
    } catch (error) {
      console.error('Super like error:', error);
    }
    
    // Move to next card
    if (swiper) {
      swiper.swipeTop();
    }
  };

  const handleLike = async (profile: any) => {
    console.log(`Liked ${profile.name}!`);
    showSwipeAnimation('like');
    
    try {
      // Send like to API
      const response = await ApiService.swipe(profile.id, 'like');
      if (response.success && response.data?.isMatch) {
        Alert.alert("It's a Match! 🎉", `You and ${profile.name} liked each other!`);
        // Navigate to match screen or show match modal
      }
    } catch (error) {
      console.error('Like error:', error);
    }
    
    // Move to next card
    if (swiper) {
      swiper.swipeRight();
    }
  };

  const handleDislike = async (profile: any) => {
    console.log(`Disliked ${profile.name}`);
    showSwipeAnimation('dislike');
    
    try {
      // Send dislike to API
      await ApiService.swipe(profile.id, 'dislike');
    } catch (error) {
      console.error('Dislike error:', error);
    }
    
    // Move to next card
    if (swiper) {
      swiper.swipeLeft();
    }
  };

  const handleBoost = (profile: any) => {
    console.log(`Boosted profile visibility!`);
    Alert.alert("Boost Activated!", "Your profile will be shown to more people for the next 30 minutes! 🚀");
  };

  const onSwipedLeft = (index: number) => {
    console.log(`Swiped left on card ${index}`);
    showSwipeAnimation('dislike');
    setCurrentIndex(index + 1);
  };

  const onSwipedRight = (index: number) => {
    console.log(`Swiped right on card ${index}`);
    showSwipeAnimation('like');
    setCurrentIndex(index + 1);
  };

  const onSwipedTop = (index: number) => {
    console.log(`Super liked card ${index}`);
    showSwipeAnimation('superlike');
    setCurrentIndex(index + 1);
  };

  return (
    <View style={homeStyles.container}>
      <View style={homeStyles.containerHome}>
        <View style={homeStyles.top}>
          <City />
          <Text style={homeStyles.appName}>Smashy</Text>
          <TouchableOpacity onPress={refreshProfiles} style={homeStyles.refreshButton}>
            <Text style={homeStyles.refreshIcon}>🔄</Text>
          </TouchableOpacity>
        </View>

        {isLoadingProfiles ? (
          <View style={styles.containerProfile}>
            <Text style={{ textAlign: 'center', fontSize: 18, marginTop: 50 }}>Loading profiles...</Text>
          </View>
        ) : matchedProfiles.length === 0 ? (
          <View style={styles.containerProfile}>
            <Text style={{ textAlign: 'center', fontSize: 18, marginTop: 50 }}>No profiles available</Text>
          </View>
        ) : (
          /* @ts-ignore - CardStack type compatibility issue */
          <CardStack
            loop
            verticalSwipe={true}
            renderNoMoreCards={() => null}
            ref={(newSwiper): void => setSwiper(newSwiper)}
            onSwipedLeft={onSwipedLeft}
            onSwipedRight={onSwipedRight}
            onSwipedTop={onSwipedTop}
          >
            {matchedProfiles.map((item, index) => (
              <Card key={item.id}>
                <CardItem
                  hasActions
                  image={item.image}
                  images={item.images}
                  distance={item.distance}
                  name={item.name}
                  description={item.description}
                  matches={item.match}
                  onProfilePress={() => handleProfilePress(item)}
                  onSuperLike={() => handleSuperLike(item)}
                  onLike={() => handleLike(item)}
                  onDislike={() => handleDislike(item)}
                  onBoost={() => handleBoost(item)}
                />
              </Card>
            ))}
          </CardStack>
        )}{/* Swipe Animation Overlay */}
        {swipeAction && (
          <Animated.View
            style={[
              homeStyles.swipeOverlay,
              {
                opacity: swipeAnimation,
                transform: [
                  {
                    scale: swipeAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.8, 1.2],
                    }),
                  },
                ],
              },
            ]}
            pointerEvents="none"
          >
            <View
              style={[
                homeStyles.swipeTextContainer,
                swipeAction === 'like' && homeStyles.likeContainer,
                swipeAction === 'dislike' && homeStyles.dislikeContainer,
                swipeAction === 'superlike' && homeStyles.superlikeContainer,
              ]}
            >
              <Text
                style={[
                  homeStyles.swipeText,
                  swipeAction === 'like' && homeStyles.likeText,
                  swipeAction === 'dislike' && homeStyles.dislikeText,
                  swipeAction === 'superlike' && homeStyles.superlikeText,
                ]}
              >
                {swipeAction === 'like' && 'LIKE'}
                {swipeAction === 'dislike' && 'NOPE'}
                {swipeAction === 'superlike' && 'SUPER LIKE'}
              </Text>
            </View>
          </Animated.View>
        )}
      </View>
    </View>
  );
};

const homeStyles = {
  container: {
    flex: 1,
    backgroundColor: PRIMARY_COLOR,
  },
  containerHome: {
    flex: 1,
    marginHorizontal: 10,
    paddingTop: 10,
  },
  top: {
    paddingTop: 50,
    marginHorizontal: 10,
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginBottom: 20,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    color: '#FF69B4', // Pink color
    textAlign: 'center' as const,
  },
  refreshButton: {
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    minWidth: 40,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  refreshIcon: {
    fontSize: 20,
  },
  swipeOverlay: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    zIndex: 1000,
  },
  swipeTextContainer: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 15,
    borderWidth: 4,
    transform: [{ rotate: '-20deg' }],
  },
  likeContainer: {
    borderColor: '#4FC3F7',
    backgroundColor: 'rgba(79, 195, 247, 0.1)',
  },
  dislikeContainer: {
    borderColor: '#FF5722',
    backgroundColor: 'rgba(255, 87, 34, 0.1)',
  },
  superlikeContainer: {
    borderColor: '#2196F3',
    backgroundColor: 'rgba(33, 150, 243, 0.1)',
  },
  swipeText: {
    fontSize: 48,
    fontWeight: '900' as const,
    letterSpacing: 3,
    textAlign: 'center' as const,
  },
  likeText: {
    color: '#4FC3F7',
  },
  dislikeText: {
    color: '#FF5722',
  },
  superlikeText: {
    color: '#2196F3',
  },
};

export default Home;
