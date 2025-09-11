import React, { useState, useEffect } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  ImageBackground,
  View,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { Icon, Message } from "../components";
import { useUser } from "../context/UserContext";
import ApiService from "../services/ApiService";
import styles, { DARK_GRAY, PRIMARY_COLOR } from "../assets/styles";

interface MessagesProps {
  navigation: any;
}

interface MatchData {
  id: string;
  user: {
    id: string;
    name: string;
    mainPhoto: string;
  };
  lastMessageAt: string;
  unreadCount: number;
}

const Messages: React.FC<MessagesProps> = ({ navigation }) => {
  const { currentUser } = useUser();
  const [matches, setMatches] = useState<MatchData[]>([]);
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
        setMatches(response.data.matches || []);
      } else {
        console.log('No matches found or API error:', response.error);
        setMatches([]);
      }
    } catch (err) {
      console.error('Error loading matches:', err);
      setError('Failed to load conversations');
      setMatches([]);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={messageStyles.centerContent}>
          <ActivityIndicator size="large" color={PRIMARY_COLOR} />
          <Text style={messageStyles.loadingText}>Loading conversations...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={messageStyles.centerContent}>
          <Text style={messageStyles.errorText}>{error}</Text>
          <TouchableOpacity onPress={loadMatches} style={messageStyles.retryButton}>
            <Text style={messageStyles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (matches.length === 0) {
      return (
        <View style={messageStyles.centerContent}>
          <Text style={messageStyles.emptyText}>No conversations yet</Text>
          <Text style={messageStyles.emptySubtext}>Start swiping to find matches!</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('ChatScreen', {
              matchId: item.id,
              user: {
                id: item.user.id,
                name: item.user.name,
                image: item.user.mainPhoto ? { uri: item.user.mainPhoto } : require('../assets/images/01.jpg'),
              }
            })}
          >
            <Message
              image={item.user.mainPhoto ? { uri: item.user.mainPhoto } : require('../assets/images/01.jpg')}
              name={item.user.name}
              lastMessage={`Tap to start chatting`}
            />
          </TouchableOpacity>
        )}
        refreshing={loading}
        onRefresh={loadMatches}
      />
    );
  };

  return (
    <ImageBackground
      source={require("../assets/images/bg.png")}
      style={styles.bg}
    >
      <View style={styles.containerMessages}>
        <View style={styles.top}>
          <Text style={styles.title}>Messages</Text>
          <TouchableOpacity onPress={loadMatches}>
            <Icon name="refresh" color={DARK_GRAY} size={20} />
          </TouchableOpacity>
        </View>
        {renderContent()}
      </View>
    </ImageBackground>
  );
};

const messageStyles = {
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
  },
  emptySubtext: {
    fontSize: 14,
    color: DARK_GRAY,
    textAlign: 'center' as const,
  },
};

export default Messages;
