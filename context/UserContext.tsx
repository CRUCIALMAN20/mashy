import React, { createContext, useContext, useState, useEffect } from 'react';

interface UserProfile {
  id: number;
  name: string;
  age: string;
  email?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  genderPreference?: 'male' | 'female' | 'both';
  photos?: string[];
  datingGoal?: 'long-term' | 'long-term-open' | 'short-term-open' | 'short-term' | 'escort' | 'sponsor' | 'hook-up';
  interests?: string[];
  lifestyle?: {
    smoker?: boolean;
    drinker?: boolean;
    pets?: boolean;
    children?: boolean;
    education?: string;
    jobTitle?: string;
  };
  preferences?: {
    ageRange?: { min: number; max: number };
    maxDistance?: number;
    datingGoals?: string[];
  };
  escortProfile?: {
    role?: 'escort' | 'client';
    services?: string[];
    tokenRate?: number;
  };
}

interface UserContextType {
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile) => void;
  updateDatingGoal: (goal: string) => void;
  updateInterests: (interests: string[]) => void;
  updatePreferences: (preferences: any) => void;
  updatePhotos: (photos: string[]) => void;
  updateEscortRole: (role: string) => void;
  updateEscortServices: (data: { services: string[]; tokenRate: number }) => void;
  createUserProfile: (userData: { 
    name: string; 
    email: string;
    dateOfBirth: string;
    phoneNumber: string;
    gender: string;
    genderPreference: string;
  }) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentUser, setCurrentUserState] = useState<UserProfile | null>(null);

  // Don't initialize with default data - let the signup process set real data
  useEffect(() => {
    // Only set default data if no user exists and we're not in signup flow
    // This will be replaced when real signup data comes through
  }, []);

  const setCurrentUser = (user: UserProfile) => {
    console.log('UserContext: Setting current user:', user);
    setCurrentUserState(user);
  };

  const updateDatingGoal = (goal: string) => {
    console.log('UserContext: Updating dating goal to:', goal);
    setCurrentUserState(prevUser => {
      if (!prevUser) {
        // If no user exists yet, create a minimal user profile
        return {
          id: Date.now(),
          name: "New User",
          age: "25",
          datingGoal: goal as any,
          photos: [],
          interests: [],
          lifestyle: {},
          preferences: {}
        };
      }
      const updatedUser = {
        ...prevUser,
        datingGoal: goal as any
      };
      console.log('UserContext: Updated user profile:', updatedUser);
      return updatedUser;
    });
  };

  const updateInterests = (interests: string[]) => {
    console.log('UserContext: Updating interests to:', interests);
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        interests
      };
      console.log('UserContext: Updated user profile:', updatedUser);
      setCurrentUserState(updatedUser);
    }
  };

  const updatePreferences = (preferences: any) => {
    if (currentUser) {
      setCurrentUserState({
        ...currentUser,
        preferences: { ...currentUser.preferences, ...preferences }
      });
    }
  };

  const updatePhotos = (photos: string[]) => {
    console.log('UserContext: Updating photos to:', photos);
    setCurrentUserState(prevUser => {
      if (!prevUser) {
        // If no user exists yet, create a minimal user profile
        return {
          id: Date.now(),
          name: "New User",
          age: "25",
          photos,
          interests: [],
          lifestyle: {},
          preferences: {}
        };
      }
      const updatedUser = {
        ...prevUser,
        photos
      };
      console.log('UserContext: Updated user profile:', updatedUser);
      return updatedUser;
    });
  };

  const updateEscortRole = (role: string) => {
    console.log('UserContext: Updating escort role to:', role);
    setCurrentUserState(prevUser => {
      if (!prevUser) return prevUser;
      
      const updatedUser = {
        ...prevUser,
        escortProfile: {
          ...prevUser.escortProfile,
          role: role as 'escort' | 'client'
        }
      };
      console.log('UserContext: Updated user profile with escort role:', updatedUser);
      return updatedUser;
    });
  };

  const updateEscortServices = (data: { services: string[]; tokenRate: number }) => {
    console.log('UserContext: Updating escort services to:', data);
    setCurrentUserState(prevUser => {
      if (!prevUser) return prevUser;
      
      const updatedUser = {
        ...prevUser,
        escortProfile: {
          ...prevUser.escortProfile,
          services: data.services,
          tokenRate: data.tokenRate
        }
      };
      console.log('UserContext: Updated user profile with escort services:', updatedUser);
      return updatedUser;
    });
  };

  const createUserProfile = (userData: { 
    name: string; 
    email: string;
    dateOfBirth: string;
    phoneNumber: string;
    gender: string;
    genderPreference: string;
  }) => {
    console.log('UserContext: Creating user profile with data:', userData);
    
    // Calculate age from date of birth
    const [day, month, year] = userData.dateOfBirth.split('/').map(num => parseInt(num));
    const today = new Date();
    const birthDate = new Date(year, month - 1, day);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const finalAge = (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) ? age - 1 : age;
    
    const newUser: UserProfile = {
      id: Date.now(),
      name: userData.name,
      age: finalAge.toString(),
      email: userData.email,
      phoneNumber: userData.phoneNumber,
      dateOfBirth: userData.dateOfBirth,
      gender: userData.gender as 'male' | 'female' | 'other',
      genderPreference: userData.genderPreference as 'male' | 'female' | 'both',
      photos: [],
      interests: [],
      lifestyle: {},
      preferences: {}
    };
    console.log('UserContext: Created new user profile:', newUser);
    setCurrentUserState(newUser);
  };

  return (
    <UserContext.Provider value={{
      currentUser,
      setCurrentUser,
      updateDatingGoal,
      updateInterests,
      updatePreferences,
      updatePhotos,
      updateEscortRole,
      updateEscortServices,
      createUserProfile
    }}>
      {children}
    </UserContext.Provider>
  );
};
