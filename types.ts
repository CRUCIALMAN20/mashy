export type CardItemT = {
  description?: string;
  hasActions?: boolean;
  hasVariant?: boolean;
  image: any;
  images?: any[];
  distance?: string;
  isOnline?: boolean;
  matches?: string;
  name: string;
  onProfilePress?: () => void;
  onSuperLike?: () => void;
  onLike?: () => void;
  onDislike?: () => void;
  onBoost?: () => void;
};

export type IconT = {
  name: any;
  size: number;
  color: string;
  style?: any;
};

export type MessageT = {
  image: any;
  lastMessage: string;
  name: string;
};

export type ProfileItemT = {
  age?: string;
  info1?: string;
  info2?: string;
  info3?: string;
  info4?: string;
  location?: string;
  matches: string;
  name: string;
};

export type TabBarIconT = {
  focused: boolean;
  iconName: any;
  text: string;
};

export type DataT = {
  id: number;
  name: string;
  isOnline: boolean;
  match: string;
  description: string;
  message: string;
  image: any;
  images?: any[];
  distance?: string;
  age?: string;
  info1?: string;
  info2?: string;
  info3?: string;
  info4?: string;
  location?: string;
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
  detailedInfo?: {
    height?: string;
    languages?: string[];
    zodiac?: string;
    education?: string;
    familyPlans?: string;
    personalityType?: string;
    communicationStyle?: string;
    loveStyle?: string;
    workout?: string;
    dietaryPreference?: string;
    socialMedia?: string;
    sleepingHabits?: string;
    location?: string;
    jobTitle?: string;
    company?: string;
    school?: string;
  };
};
