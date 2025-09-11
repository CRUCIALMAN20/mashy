import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
  Alert,
  StatusBar,
  Platform,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Icon } from "../components";
import ApiService from "../services/ApiService";
import { PRIMARY_COLOR, WHITE, DARK_GRAY, GRAY, SECONDARY_COLOR } from "../assets/styles";

interface LikeItem {
  id: string;
  name: string;
  age: number;
  image: any;
  distance: string;
  isMatched: boolean;
}

interface LikesScreenProps {
  navigation: any;
}

const LikesScreen: React.FC<LikesScreenProps> = ({ navigation }) => {
  const [likesData, setLikesData] = useState<LikeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch real likes data on component mount
  useEffect(() => {
    fetchLikes();
  }, []);

  const fetchLikes = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await ApiService.getLikes();
      
      if (response.success && response.data) {
        // Transform backend data to match our interface
        const transformedLikes = response.data.map((user: any) => ({
          id: user.id,
          name: user.name,
          age: user.age,
          image: user.image ? { uri: user.image } : require('../assets/images/01.jpg'),
          distance: "Nearby", // You can calculate actual distance if you have location data
          isMatched: false
        }));
        setLikesData(transformedLikes);
      } else {
        setError('Failed to load likes');
      }
    } catch (err) {
      console.error('Error fetching likes:', err);
      setError('Failed to load likes');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (id: string) => {
    try {
      // Call the backend swipe API to like this user
      const response = await ApiService.swipe(id, 'like');
      
      if (response.success) {
        setLikesData(prev => prev.map(item => 
          item.id === id ? { ...item, isMatched: true } : item
        ));
        
        // Show match notification
        Alert.alert(
          "It's a Match! 🎉",
          "You and this person liked each other!",
          [
            { text: "Keep Swiping", style: "cancel" },
            { text: "Send Message", onPress: () => navigation.navigate("Tab", { screen: "Chat" }) }
          ]
        );
      } else {
        Alert.alert("Error", "Failed to process like. Please try again.");
      }
    } catch (error) {
      console.error('Error liking user:', error);
      Alert.alert("Error", "Failed to process like. Please try again.");
    }
  };

  const handlePass = (id: string) => {
    setLikesData(prev => prev.filter(item => item.id !== id));
  };

  const renderLikeItem = ({ item }: { item: LikeItem }) => (
    <View style={styles.likeCard}>
      <TouchableOpacity 
        style={styles.cardImageContainer}
        activeOpacity={0.9}
        onPress={() => navigation.navigate('DetailedProfile', { 
          user: item 
        })}
      >
        <ImageBackground source={item.image} style={styles.cardImage}>
          <View style={styles.cardOverlay}>
            {item.isMatched && (
              <View style={styles.matchBadge}>
                <Ionicons name="heart" size={14} color={WHITE} />
                <Text style={styles.matchText}>MATCHED</Text>
              </View>
            )}
          </View>
        </ImageBackground>
      </TouchableOpacity>
      
      <View style={styles.cardInfo}>
        <Text style={styles.cardName} numberOfLines={1}>{item.name}, {item.age}</Text>
        <Text style={styles.cardDistance} numberOfLines={1}>{item.distance}</Text>
        
        {!item.isMatched && (
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.passButton}
              onPress={() => handlePass(item.id)}
              activeOpacity={0.7}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close" size={20} color={GRAY} />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.likeButton}
              onPress={() => handleLike(item.id)}
              activeOpacity={0.8}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="heart" size={20} color={WHITE} />
            </TouchableOpacity>
          </View>
        )}
        
        {item.isMatched && (
          <TouchableOpacity 
            style={styles.messageButton}
            onPress={() => navigation.navigate('ChatScreen', {
              user: {
                id: item.id,
                name: item.name,
                image: item.image,
                age: item.age,
              }
            })}
            activeOpacity={0.8}
          >
            <Text style={styles.messageButtonText}>Message</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={WHITE} />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>People Who Liked You</Text>
          <View style={styles.likeCount}>
            <Ionicons name="heart" size={20} color={PRIMARY_COLOR} />
            <Text style={styles.countText}>{likesData.length}</Text>
          </View>
        </View>

        {loading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator size="large" color={PRIMARY_COLOR} />
            <Text style={styles.loadingText}>Loading your likes...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorState}>
            <Ionicons name="alert-circle-outline" size={80} color={GRAY} />
            <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
            <Text style={styles.errorSubtitle}>{error}</Text>
            <TouchableOpacity 
              style={styles.retryButton}
              onPress={fetchLikes}
            >
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        ) : likesData.length > 0 ? (
          <>
            <Text style={styles.subtitle}>
              These people already liked you! Like them back for a match.
            </Text>
            
            <FlatList
              data={likesData}
              keyExtractor={(item) => item.id}
              renderItem={renderLikeItem}
              numColumns={2}
              columnWrapperStyle={styles.row}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
            />
          </>
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="heart-outline" size={80} color={GRAY} />
            <Text style={styles.emptyTitle}>No likes yet</Text>
            <Text style={styles.emptySubtitle}>
              Keep swiping to discover people who might like you!
            </Text>
            <TouchableOpacity 
              style={styles.exploreButton}
              onPress={() => navigation.navigate("Tab", { screen: "Explore" })}
            >
              <Text style={styles.exploreButtonText}>Start Exploring</Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  header: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 20 : 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold' as const,
    color: DARK_GRAY,
  },
  likeCount: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: '#FFE6E9',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    minWidth: 50,
  },
  countText: {
    fontSize: 14,
    fontWeight: 'bold' as const,
    color: PRIMARY_COLOR,
    marginLeft: 4,
  },
  subtitle: {
    fontSize: 15,
    color: GRAY,
    textAlign: 'center' as const,
    paddingHorizontal: 20,
    paddingVertical: 12,
    lineHeight: 20,
  },
  listContainer: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between' as const,
    paddingHorizontal: 4,
  },
  likeCard: {
    width: '48%',
    marginBottom: 16,
    backgroundColor: WHITE,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  cardImageContainer: {
    width: '100%',
    height: 180,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-start' as const,
  },
  cardOverlay: {
    flex: 1,
    justifyContent: 'flex-start' as const,
    alignItems: 'flex-end' as const,
    padding: 8,
  },
  matchBadge: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
  },
  matchText: {
    color: WHITE,
    fontSize: 10,
    fontWeight: 'bold' as const,
    marginLeft: 2,
  },
  cardInfo: {
    padding: 12,
    minHeight: 85,
  },
  cardName: {
    fontSize: 16,
    fontWeight: 'bold' as const,
    color: DARK_GRAY,
    marginBottom: 2,
  },
  cardDistance: {
    fontSize: 13,
    color: GRAY,
    marginBottom: 10,
  },
  actionButtons: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginTop: 'auto' as const,
  },
  passButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  likeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: PRIMARY_COLOR,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    shadowColor: PRIMARY_COLOR,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  messageButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: 'center' as const,
    marginTop: 'auto' as const,
  },
  messageButtonText: {
    color: WHITE,
    fontSize: 13,
    fontWeight: 'bold' as const,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 40,
    paddingBottom: 60,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold' as const,
    color: DARK_GRAY,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center' as const,
  },
  emptySubtitle: {
    fontSize: 15,
    color: GRAY,
    textAlign: 'center' as const,
    lineHeight: 20,
    marginBottom: 24,
  },
  exploreButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
    shadowColor: PRIMARY_COLOR,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  exploreButtonText: {
    color: WHITE,
    fontSize: 15,
    fontWeight: 'bold' as const,
  },
  loadingState: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 40,
  },
  loadingText: {
    fontSize: 16,
    color: GRAY,
    marginTop: 16,
    textAlign: 'center' as const,
  },
  errorState: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingHorizontal: 40,
    paddingBottom: 60,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold' as const,
    color: DARK_GRAY,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center' as const,
  },
  errorSubtitle: {
    fontSize: 15,
    color: GRAY,
    textAlign: 'center' as const,
    lineHeight: 20,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
    shadowColor: PRIMARY_COLOR,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  retryButtonText: {
    color: WHITE,
    fontSize: 15,
    fontWeight: 'bold' as const,
  },
};

export default LikesScreen;
