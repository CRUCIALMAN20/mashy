import { DataT } from '../types';

interface MatchingCriteria {
  datingGoalWeight: number;
  interestsWeight: number;
  lifestyleWeight: number;
  ageWeight: number;
  distanceWeight: number;
}

export class MatchingService {
  private static defaultCriteria: MatchingCriteria = {
    datingGoalWeight: 0.35,
    interestsWeight: 0.25,
    lifestyleWeight: 0.20,
    ageWeight: 0.10,
    distanceWeight: 0.10,
  };

  /**
   * Calculate compatibility percentage between current user and potential match
   */
  static calculateCompatibility(
    currentUser: DataT,
    potentialMatch: DataT,
    criteria: MatchingCriteria = this.defaultCriteria
  ): number {
    let totalScore = 0;
    let totalWeight = 0;

    // 1. Dating Goal Compatibility (35% weight)
    const datingGoalScore = this.calculateDatingGoalCompatibility(
      currentUser.datingGoal,
      potentialMatch.datingGoal
    );
    totalScore += datingGoalScore * criteria.datingGoalWeight;
    totalWeight += criteria.datingGoalWeight;

    // 2. Interests Compatibility (25% weight)
    if (currentUser.interests && potentialMatch.interests) {
      const interestsScore = this.calculateInterestsCompatibility(
        currentUser.interests,
        potentialMatch.interests
      );
      totalScore += interestsScore * criteria.interestsWeight;
      totalWeight += criteria.interestsWeight;
    }

    // 3. Lifestyle Compatibility (20% weight)
    if (currentUser.lifestyle && potentialMatch.lifestyle) {
      const lifestyleScore = this.calculateLifestyleCompatibility(
        currentUser.lifestyle,
        potentialMatch.lifestyle
      );
      totalScore += lifestyleScore * criteria.lifestyleWeight;
      totalWeight += criteria.lifestyleWeight;
    }

    // 4. Age Compatibility (10% weight)
    if (currentUser.age && potentialMatch.age) {
      const ageScore = this.calculateAgeCompatibility(
        parseInt(currentUser.age),
        parseInt(potentialMatch.age)
      );
      totalScore += ageScore * criteria.ageWeight;
      totalWeight += criteria.ageWeight;
    }

    // 5. Distance Compatibility (10% weight)
    if (potentialMatch.distance) {
      const distanceScore = this.calculateDistanceCompatibility(potentialMatch.distance);
      totalScore += distanceScore * criteria.distanceWeight;
      totalWeight += criteria.distanceWeight;
    }

    // Normalize score to 0-100 range
    const finalScore = totalWeight > 0 ? (totalScore / totalWeight) * 100 : 50;
    return Math.round(Math.min(100, Math.max(0, finalScore)));
  }

  /**
   * Calculate dating goal compatibility
   */
  private static calculateDatingGoalCompatibility(
    userGoal?: string,
    matchGoal?: string
  ): number {
    if (!userGoal || !matchGoal) return 0.5;

    // Perfect match scenarios
    if (userGoal === matchGoal) return 1.0;

    // High compatibility scenarios
    const highCompatibility: { [key: string]: string[] } = {
      'long-term': ['long-term-open'],
      'long-term-open': ['long-term', 'short-term-open'],
      'short-term-open': ['long-term-open', 'short-term'],
      'short-term': ['short-term-open', 'hook-up'],
      'hook-up': ['short-term'],
      'escort': ['sponsor'],
      'sponsor': ['escort'],
    };

    if (highCompatibility[userGoal]?.includes(matchGoal)) return 0.8;

    // Medium compatibility scenarios
    const mediumCompatibility: { [key: string]: string[] } = {
      'long-term': ['short-term-open'],
      'short-term-open': ['long-term'],
      'short-term': ['long-term-open'],
    };

    if (mediumCompatibility[userGoal]?.includes(matchGoal)) return 0.6;

    // Low compatibility for very different goals
    return 0.2;
  }

  /**
   * Calculate interests compatibility based on shared interests
   */
  private static calculateInterestsCompatibility(
    userInterests: string[],
    matchInterests: string[]
  ): number {
    if (userInterests.length === 0 || matchInterests.length === 0) return 0.5;

    const sharedInterests = userInterests.filter(interest =>
      matchInterests.includes(interest)
    );

    const totalUniqueInterests = new Set([...userInterests, ...matchInterests]).size;
    const sharedRatio = sharedInterests.length / Math.max(userInterests.length, matchInterests.length);
    
    // Bonus for having many shared interests
    const bonusMultiplier = sharedInterests.length >= 3 ? 1.2 : 1.0;
    
    return Math.min(1.0, sharedRatio * bonusMultiplier);
  }

  /**
   * Calculate lifestyle compatibility
   */
  private static calculateLifestyleCompatibility(
    userLifestyle: any,
    matchLifestyle: any
  ): number {
    let compatibilityPoints = 0;
    let totalFactors = 0;

    // Smoking compatibility
    if (userLifestyle.smoker !== undefined && matchLifestyle.smoker !== undefined) {
      compatibilityPoints += userLifestyle.smoker === matchLifestyle.smoker ? 1 : 0.3;
      totalFactors++;
    }

    // Drinking compatibility
    if (userLifestyle.drinker !== undefined && matchLifestyle.drinker !== undefined) {
      compatibilityPoints += userLifestyle.drinker === matchLifestyle.drinker ? 1 : 0.7;
      totalFactors++;
    }

    // Pets compatibility
    if (userLifestyle.pets !== undefined && matchLifestyle.pets !== undefined) {
      compatibilityPoints += userLifestyle.pets === matchLifestyle.pets ? 1 : 0.6;
      totalFactors++;
    }

    // Children compatibility
    if (userLifestyle.children !== undefined && matchLifestyle.children !== undefined) {
      compatibilityPoints += userLifestyle.children === matchLifestyle.children ? 1 : 0.4;
      totalFactors++;
    }

    // Education compatibility
    if (userLifestyle.education && matchLifestyle.education) {
      const educationMatch = this.calculateEducationCompatibility(
        userLifestyle.education,
        matchLifestyle.education
      );
      compatibilityPoints += educationMatch;
      totalFactors++;
    }

    return totalFactors > 0 ? compatibilityPoints / totalFactors : 0.5;
  }

  /**
   * Calculate age compatibility
   */
  private static calculateAgeCompatibility(userAge: number, matchAge: number): number {
    const ageDifference = Math.abs(userAge - matchAge);
    
    if (ageDifference <= 2) return 1.0;
    if (ageDifference <= 5) return 0.9;
    if (ageDifference <= 8) return 0.7;
    if (ageDifference <= 12) return 0.5;
    if (ageDifference <= 15) return 0.3;
    return 0.1;
  }

  /**
   * Calculate distance compatibility
   */
  private static calculateDistanceCompatibility(distance: string): number {
    const distanceValue = parseFloat(distance.replace(/[^\d.]/g, ''));
    
    if (distanceValue <= 5) return 1.0;
    if (distanceValue <= 10) return 0.8;
    if (distanceValue <= 20) return 0.6;
    if (distanceValue <= 50) return 0.4;
    return 0.2;
  }

  /**
   * Calculate education compatibility
   */
  private static calculateEducationCompatibility(userEdu: string, matchEdu: string): number {
    const educationLevels = [
      'High School',
      'Some College',
      'Bachelor\'s',
      'Master\'s',
      'PhD'
    ];

    const userLevel = educationLevels.indexOf(userEdu);
    const matchLevel = educationLevels.indexOf(matchEdu);

    if (userLevel === -1 || matchLevel === -1) return 0.5;

    const levelDifference = Math.abs(userLevel - matchLevel);
    
    if (levelDifference === 0) return 1.0;
    if (levelDifference === 1) return 0.8;
    if (levelDifference === 2) return 0.6;
    return 0.4;
  }

  /**
   * Filter and sort potential matches based on compatibility
   */
  static getCompatibleMatches(
    currentUser: DataT,
    potentialMatches: DataT[],
    minCompatibility: number = 30
  ): DataT[] {
    const matchesWithScores = potentialMatches
      .map(match => ({
        ...match,
        match: this.calculateCompatibility(currentUser, match).toString()
      }))
      .filter(match => parseInt(match.match) >= minCompatibility)
      .sort((a, b) => parseInt(b.match) - parseInt(a.match));

    return matchesWithScores;
  }

  /**
   * Get match explanation for debugging/display
   */
  static getMatchExplanation(currentUser: DataT, potentialMatch: DataT): string {
    const datingGoalScore = this.calculateDatingGoalCompatibility(
      currentUser.datingGoal,
      potentialMatch.datingGoal
    );
    
    const interestsScore = currentUser.interests && potentialMatch.interests
      ? this.calculateInterestsCompatibility(currentUser.interests, potentialMatch.interests)
      : 0;

    const sharedInterests = currentUser.interests && potentialMatch.interests
      ? currentUser.interests.filter(i => potentialMatch.interests!.includes(i))
      : [];

    let explanation = `Dating Goals: ${Math.round(datingGoalScore * 100)}% compatible`;
    
    if (sharedInterests.length > 0) {
      explanation += `\nShared Interests: ${sharedInterests.join(', ')}`;
    }
    
    if (interestsScore > 0) {
      explanation += `\nInterests: ${Math.round(interestsScore * 100)}% compatible`;
    }

    return explanation;
  }
}

export default MatchingService;
