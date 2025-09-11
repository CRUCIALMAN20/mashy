import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useUser } from "../context/UserContext";
import ApiService from "../services/ApiService";
import { PRIMARY_COLOR, WHITE, DARK_GRAY, GRAY } from "../assets/styles";

interface ChatMessage {
  id: string;
  content: string;
  isMe: boolean;
  createdAt: string;
  sender: {
    id: string;
    name: string;
  };
}

interface ChatScreenProps {
  navigation: any;
  route: {
    params: {
      matchId: string;
      user: {
        id: string;
        name: string;
        image: any;
      };
    };
  };
}

const ChatScreen: React.FC<ChatScreenProps> = ({ navigation, route }) => {
  const { matchId, user } = route.params;
  const { currentUser } = useUser();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    loadMessages();
  }, [matchId]);

  useEffect(() => {
    // Scroll to bottom when messages change
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const loadMessages = async () => {
    try {
      setLoading(true);
      const response = await ApiService.getMessages(matchId);
      
      if (response.success && response.data) {
        const formattedMessages = response.data.messages.map((msg: any) => ({
          id: msg.id,
          content: msg.content,
          isMe: msg.sender.id === currentUser?.id.toString(),
          createdAt: msg.createdAt,
          sender: msg.sender
        }));
        setMessages(formattedMessages);
      } else {
        console.log('No messages found or API error:', response.error);
        setMessages([]);
      }
    } catch (error) {
      console.error('Error loading messages:', error);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!message.trim() || sending) return;

    setSending(true);
    try {
      const response = await ApiService.sendMessage(matchId, message.trim());
      
      if (response.success && response.data) {
        // Add the new message to the list
        const newMessage: ChatMessage = {
          id: response.data.id,
          content: response.data.content,
          isMe: true,
          createdAt: response.data.createdAt,
          sender: response.data.sender
        };

        setMessages(prev => [...prev, newMessage]);
        setMessage("");
      } else {
        console.error('Failed to send message:', response.error);
        // Show error to user but don't add optimistic message
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => (
    <View style={[
      styles.messageContainer,
      item.isMe ? styles.myMessage : styles.theirMessage
    ]}>
      <View style={[
        styles.messageBubble,
        item.isMe ? styles.myBubble : styles.theirBubble
      ]}>
        <Text style={[
          styles.messageText,
          item.isMe ? styles.myMessageText : styles.theirMessageText
        ]}>
          {item.content}
        </Text>
      </View>
      <Text style={styles.timestamp}>
        {formatTime(item.createdAt)}
      </Text>
    </View>
  );

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor={WHITE} />
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView 
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={24} color={PRIMARY_COLOR} />
            </TouchableOpacity>
            
            <View style={styles.userInfo}>
              <Image source={user.image} style={styles.profileImage} />
              <View>
                <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userStatus}>Online</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.moreButton}>
            <Ionicons name="ellipsis-horizontal" size={24} color={DARK_GRAY} />
          </TouchableOpacity>
        </View>

        {/* Messages List */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading messages...</Text>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={renderMessage}
            style={styles.messagesList}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>Start your conversation!</Text>
                <Text style={styles.emptySubtext}>Send a message to {user.name}</Text>
              </View>
            }
          />
        )}

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={message}
            onChangeText={setMessage}
            placeholder="Type a message..."
            placeholderTextColor={GRAY}
            multiline
            maxLength={500}
          />
          <TouchableOpacity 
            style={[
              styles.sendButton,
              message.trim() ? styles.sendButtonActive : styles.sendButtonInactive
            ]}
            onPress={sendMessage}
            disabled={!message.trim()}
          >
            <Ionicons 
              name="send" 
              size={20} 
              color={message.trim() ? WHITE : GRAY} 
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    alignItems: 'center' as const,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 16 : 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    backgroundColor: WHITE,
  },
  backButton: {
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    color: DARK_GRAY,
  },
  userStatus: {
    fontSize: 14,
    color: PRIMARY_COLOR,
    marginTop: 2,
  },
  moreButton: {
    padding: 4,
  },
  messagesList: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  messagesContent: {
    paddingVertical: 16,
  },
  messageContainer: {
    marginVertical: 4,
    paddingHorizontal: 16,
  },
  myMessage: {
    alignItems: 'flex-end' as const,
  },
  theirMessage: {
    alignItems: 'flex-start' as const,
  },
  messageBubble: {
    maxWidth: '75%',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 4,
  },
  myBubble: {
    backgroundColor: PRIMARY_COLOR,
    borderBottomRightRadius: 6,
  },
  theirBubble: {
    backgroundColor: WHITE,
    borderBottomLeftRadius: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  myMessageText: {
    color: WHITE,
  },
  theirMessageText: {
    color: DARK_GRAY,
  },
  timestamp: {
    fontSize: 12,
    color: GRAY,
    marginHorizontal: 8,
  },
  inputContainer: {
    flexDirection: 'row' as const,
    alignItems: 'flex-end' as const,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: WHITE,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    maxHeight: 100,
    backgroundColor: '#F8F9FA',
    marginRight: 12,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  sendButtonActive: {
    backgroundColor: PRIMARY_COLOR,
  },
  sendButtonInactive: {
    backgroundColor: '#F0F0F0',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    padding: 20,
  },
  loadingText: {
    fontSize: 16,
    color: GRAY,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: DARK_GRAY,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: GRAY,
    textAlign: 'center' as const,
  },
};

export default ChatScreen;
