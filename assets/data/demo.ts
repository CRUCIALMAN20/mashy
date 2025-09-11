import { DataT } from "../../types";
import IMAGE_01 from "../images/01.jpg";
import IMAGE_02 from "../images/02.jpg";
import IMAGE_03 from "../images/03.jpg";
import IMAGE_04 from "../images/04.jpg";
import IMAGE_05 from "../images/05.jpg";
import IMAGE_06 from "../images/06.jpg";
import IMAGE_07 from "../images/07.jpg";
import IMAGE_08 from "../images/08.jpg";
import IMAGE_09 from "../images/09.jpg";
import IMAGE_10 from "../images/10.jpg";

const data: DataT[] = [
  {
    id: 1,
    name: "Leanne Graham",
    isOnline: true,
    match: "78",
    description:
      "Adventure seeker and photography enthusiast. Love capturing moments and making memories around the world! 📸✈️",
    message:
      "I will go back to Gotham and I will fight men Iike this but I will not become an executioner.",
    image: IMAGE_01,
    images: [IMAGE_01, IMAGE_02, IMAGE_03],
    distance: "2 km away",
    age: "25",
    datingGoal: "long-term",
    interests: ["Travel", "Photography", "Dancing", "Music", "Adventure", "Nature", "Art"],
    lifestyle: {
      smoker: false,
      drinker: true,
      pets: true,
      children: false,
      education: "Bachelor's Degree",
      jobTitle: "Professional Photographer"
    },
    detailedInfo: {
      height: "5'6\"",
      languages: ["English", "Spanish", "French"],
      zodiac: "Leo",
      education: "Bachelor's in Fine Arts",
      familyPlans: "Want someday",
      personalityType: "ENFP",
      communicationStyle: "Big time texter",
      loveStyle: "Physical touch",
      workout: "Often",
      dietaryPreference: "Vegetarian",
      socialMedia: "Socially active",
      sleepingHabits: "Early bird",
      location: "New York, NY",
      jobTitle: "Professional Photographer",
      company: "Freelance Studio",
      school: "NYU"
    }
  },
  {
    id: 2,
    name: "Clementine Bauch",
    match: "93",
    description:
      "Creative soul with a passion for design and meaningful connections. Looking for someone to share life's beautiful moments with! 🎨💕",
    isOnline: false,
    message: "Someone like you. Someone who'll rattle the cages.",
    image: IMAGE_02,
    images: [IMAGE_02, IMAGE_04, IMAGE_06],
    distance: "5 km away",
    age: "28",
    datingGoal: "long-term-open",
    interests: ["Art", "Design", "Fitness", "Cooking", "Movies", "Wine Tasting", "Museums"],
    lifestyle: {
      smoker: false,
      drinker: true,
      pets: false,
      children: true,
      education: "Master's Degree",
      jobTitle: "UX Designer"
    },
    detailedInfo: {
      height: "5'4\"",
      languages: ["English", "Italian"],
      zodiac: "Scorpio",
      education: "Master's in Design",
      familyPlans: "Have and want more",
      personalityType: "INFJ",
      communicationStyle: "Video caller",
      loveStyle: "Words of affirmation",
      workout: "Sometimes",
      dietaryPreference: "Flexitarian",
      socialMedia: "Socially active",
      sleepingHabits: "Night owl",
      location: "San Francisco, CA",
      jobTitle: "UX Designer",
      company: "Tech Startup",
      school: "Stanford University"
    }
  },
  {
    id: 3,
    name: "Ervin Howell",
    match: "45",
    description:
      "Tech enthusiast and comedy lover. Always up for a good laugh and deep conversations about the future! 🚀😄",
    isOnline: false,
    message:
      "Oh, hee-hee, aha. Ha, ooh, hee, ha-ha, ha-ha. And I thought my jokes were bad.",
    image: IMAGE_03,
    images: [IMAGE_03, IMAGE_07],
    distance: "12 km away",
    age: "32",
    datingGoal: "short-term",
    interests: ["Comedy", "Gaming", "Technology", "Movies", "Stand-up", "Podcasts"],
    lifestyle: {
      smoker: true,
      drinker: true,
      pets: false,
      children: false,
      education: "Bachelor's Degree",
      jobTitle: "Software Developer"
    },
    detailedInfo: {
      height: "6'1\"",
      languages: ["English", "German"],
      zodiac: "Gemini",
      education: "Bachelor's in Computer Science",
      familyPlans: "Don't want",
      personalityType: "ENTP",
      communicationStyle: "Phone caller",
      loveStyle: "Quality time",
      workout: "Never",
      dietaryPreference: "Omnivore",
      socialMedia: "Socially inactive",
      sleepingHabits: "Night owl",
      location: "Austin, TX",
      jobTitle: "Software Developer",
      company: "Gaming Studio",
      school: "UT Austin"
    }
  },
  {
    id: 4,
    name: "John Lebsack",
    match: "88",
    description:
      "Marketing professional with a love for travel and fitness. Seeking genuine connections and shared adventures! 🌍💪",
    isOnline: true,
    message: "Bats frighten me. It's time my enemies shared my dread.",
    image: IMAGE_04,
    images: [IMAGE_04, IMAGE_08, IMAGE_09, IMAGE_10],
    distance: "3 km away",
    age: "29",
    datingGoal: "long-term",
    interests: ["Travel", "Fitness", "Adventure", "Marketing", "Books", "Hiking", "Coffee"],
    lifestyle: {
      smoker: false,
      drinker: false,
      pets: true,
      children: false,
      education: "Master's Degree",
      jobTitle: "Marketing Manager"
    },
    detailedInfo: {
      height: "5'11\"",
      languages: ["English", "Portuguese"],
      zodiac: "Aries",
      education: "Master's in Business",
      familyPlans: "Want someday",
      personalityType: "ESTJ",
      communicationStyle: "Big time texter",
      loveStyle: "Acts of service",
      workout: "Often",
      dietaryPreference: "Pescatarian",
      socialMedia: "Socially active",
      sleepingHabits: "Early bird",
      location: "Miami, FL",
      jobTitle: "Marketing Manager",
      company: "Digital Agency",
      school: "University of Miami"
    }
  },
  {
    id: 5,
    name: "James Dietrich",
    match: "76",
    description:
      "Philosophy teacher with a love for sports and deep conversations. Looking for someone to explore life's mysteries with! 🤔⚽",
    isOnline: false,
    message: "It's not who I am underneath but what I do that defines me.",
    image: IMAGE_05,
    images: [IMAGE_05, IMAGE_01],
    distance: "8 km away",
    age: "31",
    datingGoal: "short-term-open",
    interests: ["Philosophy", "Sports", "Music", "Reading", "Meditation", "Soccer"],
    lifestyle: {
      smoker: false,
      drinker: true,
      pets: false,
      children: true,
      education: "Master's Degree",
      jobTitle: "Philosophy Teacher"
    },
    detailedInfo: {
      height: "6'0\"",
      languages: ["English", "Latin", "Greek"],
      zodiac: "Sagittarius",
      education: "Master's in Philosophy",
      familyPlans: "Have and want more",
      personalityType: "INTP",
      communicationStyle: "Better in person",
      loveStyle: "Quality time",
      workout: "Often",
      dietaryPreference: "Vegan",
      socialMedia: "Socially inactive",
      sleepingHabits: "Early bird",
      location: "Boston, MA",
      jobTitle: "Philosophy Teacher",
      company: "Boston University",
      school: "Harvard University"
    }
  },
  {
    id: 6,
    name: "Patricia Schulist",
    match: "95",
    description:
      "Fashion designer with expensive taste and a love for luxury. Seeking someone who appreciates the finer things in life! 👗💎",
    isOnline: true,
    message:
      "You have nothing, nothing to threaten me with. Nothing to do with all your strength.",
    image: IMAGE_06,
    images: [IMAGE_06, IMAGE_02, IMAGE_05],
    distance: "1 km away",
    age: "26",
    datingGoal: "sponsor",
    interests: ["Fashion", "Shopping", "Art", "Fine Dining", "Travel", "Luxury", "Design"],
    lifestyle: {
      smoker: false,
      drinker: true,
      pets: true,
      children: false,
      education: "Bachelor's Degree",
      jobTitle: "Fashion Designer"
    },
    detailedInfo: {
      height: "5'8\"",
      languages: ["English", "French", "Italian"],
      zodiac: "Libra",
      education: "Bachelor's in Fashion Design",
      familyPlans: "Don't want",
      personalityType: "ESFP",
      communicationStyle: "Video caller",
      loveStyle: "Receiving gifts",
      workout: "Sometimes",
      dietaryPreference: "Gluten-free",
      socialMedia: "Social media influencer",
      sleepingHabits: "Night owl",
      location: "Los Angeles, CA",
      jobTitle: "Fashion Designer",
      company: "High-End Boutique",
      school: "Fashion Institute"
    }
  },
  {
    id: 7,
    name: "Chelsey Weissnat",
    match: "67",
    description:
      "Nightlife enthusiast and fitness lover. Always ready for adventure and good times! Let's dance the night away! 💃🍻",
    isOnline: true,
    message:
      "Never start with the head. The victim gets all fuzzy. He can't feel the next... See?",
    image: IMAGE_07,
    images: [IMAGE_07, IMAGE_03, IMAGE_09],
    distance: "15 km away",
    age: "24",
    datingGoal: "hook-up",
    interests: ["Nightlife", "Dancing", "Fitness", "Adventure", "Clubbing", "Drinks"],
    lifestyle: {
      smoker: true,
      drinker: true,
      pets: false,
      children: false,
      education: "Some College",
      jobTitle: "Bartender"
    },
    detailedInfo: {
      height: "5'5\"",
      languages: ["English"],
      zodiac: "Aquarius",
      education: "Some College",
      familyPlans: "Don't want",
      personalityType: "ESTP",
      communicationStyle: "Big time texter",
      loveStyle: "Physical touch",
      workout: "Often",
      dietaryPreference: "Omnivore",
      socialMedia: "Social media influencer",
      sleepingHabits: "Night owl",
      location: "Las Vegas, NV",
      jobTitle: "Bartender",
      company: "High-End Club",
      school: "Community College"
    }
  },
  {
    id: 8,
    name: "Nicky Runol",
    match: "85",
    description:
      "Professional model and photography enthusiast. Love capturing beauty in all its forms and living life to the fullest! 📷✨",
    age: "27",
    location: "Irvine, CA",
    info1: 'Straight, Single, 5"10',
    info2: "Tea Totaller, Loves Photography & Travel",
    info3: "Beaches, Mountain, Cafe, Movies",
    info4: "Last seen: 23h ago",
    isOnline: true,
    message:
      "And as for the television's so-called plan, Batman has no jurisdiction.",
    image: IMAGE_08,
    images: [IMAGE_08, IMAGE_01, IMAGE_04],
    distance: "6 km away",
    datingGoal: "escort",
    interests: ["Photography", "Travel", "Beaches", "Movies", "Cafe", "Modeling", "Wellness"],
    lifestyle: {
      smoker: false,
      drinker: false,
      pets: true,
      children: false,
      education: "Bachelor's Degree",
      jobTitle: "Professional Model"
    },
    detailedInfo: {
      height: "5'10\"",
      languages: ["English", "Japanese"],
      zodiac: "Virgo",
      education: "Bachelor's in Communications",
      familyPlans: "Want someday",
      personalityType: "ISFP",
      communicationStyle: "Video caller",
      loveStyle: "Physical touch",
      workout: "Often",
      dietaryPreference: "Vegetarian",
      socialMedia: "Social media influencer",
      sleepingHabits: "Early bird",
      location: "Irvine, CA",
      jobTitle: "Professional Model",
      company: "Modeling Agency",
      school: "UC Irvine"
    }
  },
  {
    id: 9,
    name: "Glenna Reichert",
    match: "74",
    description:
      "Art director with a passion for creativity and culture. Love exploring galleries, sipping wine, and meaningful conversations! 🎨🍷",
    isOnline: true,
    message:
      "This is what happens when an unstoppable force meets an immovable object.",
    image: IMAGE_09,
    images: [IMAGE_09, IMAGE_04, IMAGE_07],
    distance: "4 km away",
    age: "30",
    datingGoal: "long-term-open",
    interests: ["Art", "Travel", "Wine", "Books", "Yoga", "Culture", "Museums"],
    lifestyle: {
      smoker: false,
      drinker: true,
      pets: false,
      children: true,
      education: "Master's Degree",
      jobTitle: "Art Director"
    },
    detailedInfo: {
      height: "5'7\"",
      languages: ["English", "French", "Spanish"],
      zodiac: "Pisces",
      education: "Master's in Fine Arts",
      familyPlans: "Have and want more",
      personalityType: "INFP",
      communicationStyle: "Better in person",
      loveStyle: "Words of affirmation",
      workout: "Sometimes",
      dietaryPreference: "Pescatarian",
      socialMedia: "Socially active",
      sleepingHabits: "In between",
      location: "Portland, OR",
      jobTitle: "Art Director",
      company: "Creative Agency",
      school: "Rhode Island School of Design"
    }
  },
  {
    id: 10,
    name: "Kurtis DuBuque",
    match: "98",
    description:
      "Successful entrepreneur with a passion for business and luxury lifestyle. Looking for someone to share success and adventures! 💼🏌️",
    isOnline: false,
    message:
      "You want order in Gotham. Batman must take off his mask and turn himself in.",
    image: IMAGE_10,
    images: [IMAGE_10, IMAGE_06],
    distance: "20 km away",
    age: "35",
    datingGoal: "sponsor",
    interests: ["Business", "Travel", "Fine Dining", "Golf", "Cars", "Luxury", "Wine"],
    lifestyle: {
      smoker: false,
      drinker: true,
      pets: false,
      children: true,
      education: "Master's Degree",
      jobTitle: "CEO"
    },
    detailedInfo: {
      height: "6'2\"",
      languages: ["English", "Mandarin", "Spanish"],
      zodiac: "Capricorn",
      education: "MBA from Wharton",
      familyPlans: "Have and want more",
      personalityType: "ENTJ",
      communicationStyle: "Phone caller",
      loveStyle: "Acts of service",
      workout: "Often",
      dietaryPreference: "Omnivore",
      socialMedia: "Socially inactive",
      sleepingHabits: "Early bird",
      location: "Manhattan, NY",
      jobTitle: "CEO",
      company: "Tech Unicorn",
      school: "Wharton Business School"
    }
  },
];

export default data;
