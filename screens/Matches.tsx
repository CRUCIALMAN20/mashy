import React, { useState, useEffect } from "react";
import {
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { CardItem, Icon } from "../components";
import { useUser } from "../context/UserContext";
import ApiService from "../services/ApiService";
import styles, { DARK_GRAY, WHITE, PRIMARY_COLOR } from "../assets/styles";

interface MatchData {
  id: string;
  user: {
    id: string;
    name: string;
    mainPhoto: string;
    isVerified: boolean;
    lastActive: string;
  };
  createdAt: string;
}

const Matches = ({ navigation }: { navigation: any }) => {
  const { currentUser } = useUser();
  const [matches, setMatches] = useState<MatchData[]>([]);
  const [availableProfiles, setAvailableProfiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await ApiService.getMatches();
      
      if (response.success && response.data) {
        const userMatches = response.data.matches || [];
        setMatches(userMatches);
        
        // If no matches, load available profiles to show
        if (userMatches.length === 0) {
          await loadAvailableProfiles();
        }
      } else {
        console.log('No matches found, loading available profiles');
        setMatches([]);
        await loadAvailableProfiles();
      }
    } catch (err) {
      console.error('Error loading matches:', err);
      setError('Failed to load matches');
      setMatches([]);
      // Still try to load available profiles on error
      await loadAvailableProfiles();
    } finally {
      setLoading(false);
    }
  };

  const loadAvailableProfiles = async () => {
    try {
      const profilesResponse = await ApiService.getDiscoverProfiles(20);
      
      if (profilesResponse.success && profilesResponse.data?.profiles?.length > 0) {
        // Format profiles to match the display structure
        const formattedProfiles = profilesResponse.data.profiles.map((profile: any) => ({
          id: profile._id,
          user: {
            id: profile._id,
            name: profile.name,
            mainPhoto: profile.photos?.[0]?.url || null,
            isVerified: profile.isVerified || false,
            lastActive: profile.lastActive || new Date().toISOString(),
          },
          isAvailable: true, // Flag to distinguish from real matches
        }));
        setAvailableProfiles(formattedProfiles);
      }
    } catch (error) {
      console.error('Error loading available profiles:', error);
      setAvailableProfiles([]);
    }
  };

  const handleProfilePress = (item: MatchData | any) => {
    if (item.isAvailable) {
      // For available profiles, navigate to their detailed profile
      navigation.navigate('DetailedProfile', {
        userId: item.user.id,
        name: item.user.name,
        image: item.user.mainPhoto ? { uri: item.user.mainPhoto } : require('../assets/images/01.jpg'),
      });
    } else {
      // For actual matches, navigate to chat
      navigation.navigate('ChatScreen', {
        matchId: item.id,
        user: {
          id: item.user.id,
          name: item.user.name,
          image: item.user.mainPhoto ? { uri: item.user.mainPhoto } : require('../assets/images/01.jpg'),
        }
      });
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={matchStyles.centerContent}>
          <ActivityIndicator size="large" color={PRIMARY_COLOR} />
          <Text style={matchStyles.loadingText}>Loading matches...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={matchStyles.centerContent}>
          <Text style={matchStyles.errorText}>{error}</Text>
          <TouchableOpacity onPress={loadMatches} style={matchStyles.retryButton}>
            <Text style={matchStyles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (matches.length === 0 && availableProfiles.length === 0) {
      return (
        <View style={matchStyles.centerContent}>
          <Text style={matchStyles.emptyText}>No profiles available</Text>
          <Text style={matchStyles.emptySubtext}>Check back later for new people to meet!</Text>
        </View>
      );
    }

    // Show actual matches if available, otherwise show available profiles
    const displayData = matches.length > 0 ? matches : availableProfiles;
    const isShowingMatches = matches.length > 0;

    return (
      <View style={{ flex: 1 }}>
        {!isShowingMatches && availableProfiles.length > 0 && (
          <View style={matchStyles.headerNotice}>
            <Text style={matchStyles.headerNoticeText}>
              People you might like
            </Text>
            <Text style={matchStyles.headerNoticeSubtext}>
              Tap to view profiles and start matching!
            </Text>
          </View>
        )}
        
        <FlatList
          numColumns={2}
          data={displayData}
          keyExtractor={(item) => item.id || item.user?.id}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleProfilePress(item)}>
              <CardItem
                image={item.user.mainPhoto ? { uri: item.user.mainPhoto } : require('../assets/images/01.jpg')}
                name={item.user.name}
                isOnline={new Date(item.user.lastActive) > new Date(Date.now() - 15 * 60 * 1000)}
                hasVariant
              />
            </TouchableOpacity>
          )}
          refreshing={loading}
          onRefresh={loadMatches}
          contentContainerStyle={displayData.length === 0 ? { flex: 1 } : {}}
        />
      </View>
    );
  };

  return (
    <View style={matchStyles.container}>
      <View style={matchStyles.header}>
        <Text style={matchStyles.title}>Matches</Text>
        <TouchableOpacity onPress={loadMatches}>
          <Icon name="refresh" color={DARK_GRAY} size={20} />
        </TouchableOpacity>
      </View>
      <View style={matchStyles.content}>
        {renderContent()}
      </View>
    </View>
  );
};

const matchStyles = {
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    backgroundColor: WHITE,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    color: DARK_GRAY,
  },
  content: {
    flex: 1,
    paddingHorizontal: 10,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    padding: 20,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: DARK_GRAY,
  },
  errorText: {
    fontSize: 16,
    color: '#FF4458',
    textAlign: 'center' as const,
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: DARK_GRAY,
    marginBottom: 8,
    textAlign: 'center' as const,
  },
  emptySubtext: {
    fontSize: 14,
    color: DARK_GRAY,
    textAlign: 'center' as const,
  },
  headerNotice: {
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  headerNoticeText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: DARK_GRAY,
    marginBottom: 4,
  },
  headerNoticeSubtext: {
    fontSize: 12,
    color: '#6C757D',
  },
};

export default Matches;
