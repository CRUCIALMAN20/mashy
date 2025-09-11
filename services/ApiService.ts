// import AsyncStorage from '@react-native-async-storage/async-storage';
// Temporarily using in-memory storage for tokens
let authToken: string | null = null;

const MockAsyncStorage = {
  getItem: async (key: string) => {
    if (key === 'authToken') return authToken;
    return null;
  },
  setItem: async (key: string, value: string) => {
    if (key === 'authToken') authToken = value;
    console.log(`🔑 Token stored: ${value ? 'YES' : 'NO'}`);
  },
  removeItem: async (key: string) => {
    if (key === 'authToken') authToken = null;
    console.log('🔑 Token removed');
  },
};

const BASE_URL = __DEV__ 
  ? 'http://192.168.0.102:3001/api' 
  : 'https://smashy-backend-3t4393ze3-crucialman20s-projects.vercel.app/api';

interface RegisterData {
  name: string;
  email: string;
  password: string;
  dateOfBirth: string;
  phoneNumber: string;
  gender: string;
  genderPreference: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface ApiResponse {
  success: boolean;
  data?: any;
  message?: string;
  error?: string;
}

interface ProfileData {
  name?: string;
  age?: number;
  bio?: string;
  photos?: string[];
  location?: {
    latitude: number;
    longitude: number;
  };
  city?: string;
  lookingFor?: string;
  ageRange?: {
    min: number;
    max: number;
  };
  maxDistance?: number;
  genderPreference?: string;
  height?: string;
  education?: string;
  jobTitle?: string;
  company?: string;
  school?: string;
  lifestyle?: {
    pets?: string;
    drinking?: string;
    smoking?: string;
    workout?: string;
    dietaryPreference?: string;
    socialMedia?: string;
    sleepingHabits?: string;
  };
  basics?: {
    zodiac?: string;
    education?: string;
    familyPlans?: string;
    personalityType?: string;
    communicationStyle?: string;
    loveStyle?: string;
  };
  interests?: string[];
  languages?: string[];
}

class ApiService {
  private static async getAuthToken(): Promise<string | null> {
    try {
      return await MockAsyncStorage.getItem('authToken');
    } catch (error) {
      console.error('Error getting auth token:', error);
      return null;
    }
  }

  private static async request(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse> {
    try {
      const token = await this.getAuthToken();
      
      const defaultHeaders: HeadersInit = {
        'Content-Type': 'application/json',
      };

      if (token) {
        defaultHeaders.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
          ...defaultHeaders,
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.error || 'Request failed',
        };
      }

      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  static async register(userData: RegisterData): Promise<ApiResponse> {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  static async login(credentials: LoginData): Promise<ApiResponse> {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (response.success && response.data?.token) {
      await MockAsyncStorage.setItem('authToken', response.data.token);
    }

    return response;
  }

  static async logout(): Promise<void> {
    try {
      await MockAsyncStorage.removeItem('authToken');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  }

  static async getCurrentUser(): Promise<ApiResponse> {
    return this.request('/auth/me');
  }

  static async getProfile(): Promise<ApiResponse> {
    return this.request('/profile');
  }

  static async updateProfile(profileData: ProfileData): Promise<ApiResponse> {
    return this.request('/profile/update', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  static async uploadPhoto(photoUri: string): Promise<ApiResponse> {
    try {
      const formData = new FormData();
      formData.append('photo', {
        uri: photoUri,
        type: 'image/jpeg',
        name: 'photo.jpg',
      } as any);

      const token = await this.getAuthToken();
      
      const response = await fetch(`${BASE_URL}/profile/upload-photo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.error || `HTTP ${response.status}`,
        };
      }

      return {
        success: true,
        data,
      };
    } catch (error) {
      console.error('Photo upload failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      };
    }
  }

  static async updateLocation(latitude: number, longitude: number): Promise<ApiResponse> {
    return this.request('/profile/location', {
      method: 'PUT',
      body: JSON.stringify({ latitude, longitude }),
    });
  }

  static async swipe(targetUserId: string, action: 'like' | 'dislike' | 'superlike'): Promise<ApiResponse> {
    return this.request('/swipe', {
      method: 'POST',
      body: JSON.stringify({ targetUserId, action }),
    });
  }

  static async getMatches(): Promise<ApiResponse> {
    return this.request('/match');
  }

  static async getDiscoverProfiles(limit: number = 20): Promise<ApiResponse> {
    return this.request(`/profile/discover?limit=${limit}`);
  }

  static async unmatch(matchId: string): Promise<ApiResponse> {
    return this.request(`/match/${matchId}/unmatch`, {
      method: 'DELETE',
    });
  }

  static async getMessages(matchId: string): Promise<ApiResponse> {
    return this.request(`/messages/match/${matchId}`);
  }

  static async sendMessage(matchId: string, content: string, messageType: string = 'text'): Promise<ApiResponse> {
    return this.request('/messages', {
      method: 'POST',
      body: JSON.stringify({ matchId, content, messageType }),
    });
  }

  static async getLikes(): Promise<ApiResponse> {
    return this.request('/swipe/likes');
  }

  static async checkServerHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${BASE_URL.replace('/api', '')}/`);
      return response.ok;
    } catch (error) {
      console.error('Server health check failed:', error);
      return false;
    }
  }
}

export default ApiService;
