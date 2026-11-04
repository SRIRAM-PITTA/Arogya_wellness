import { UserProfile } from '../types';

export const DEFAULT_PROFILES: UserProfile[] = [
  {
    id: 'profile-arjun',
    name: 'Arjun Venkat',
    username: 'arjun',
    age: 29,
    gender: 'male',
    heightCm: 178,
    weightKg: 74,
    bloodPressure: '118/76',
    activityLevel: 'sedentary',
    chronicConditions: ['Cervical spine strain (Desk posture)', 'Mild seasonal allergies'],
    allergies: ['Peanuts'],
    currentMedications: ['Vitamin D3 (2000 IU/day)', 'Omega-3 Fish Oil'],
    dietaryPreference: 'vegetarian',
    primaryGoal: 'pain-relief'
  },
  {
    id: 'profile-priya',
    name: 'Priya Sharma',
    username: 'priya',
    age: 34,
    gender: 'female',
    heightCm: 165,
    weightKg: 58,
    bloodPressure: '115/72',
    activityLevel: 'active',
    chronicConditions: ['Gastroesophageal Reflux (GERD)', 'Patellofemoral knee discomfort'],
    allergies: ['Dairy / Lactose intolerant'],
    currentMedications: ['Magnesium Glycinate (200mg before bed)'],
    dietaryPreference: 'mediterranean',
    primaryGoal: 'gut-health'
  },
  {
    id: 'profile-marcus',
    name: 'Marcus Miller',
    username: 'marcus',
    age: 46,
    gender: 'male',
    heightCm: 182,
    weightKg: 86,
    bloodPressure: '128/82',
    activityLevel: 'light',
    chronicConditions: ['Hypertension (borderline)', 'Stress-induced insomnia', 'Occasional tension migraines'],
    allergies: ['None declared'],
    currentMedications: ['CoQ10 (100mg)', 'L-Theanine (200mg as needed)'],
    dietaryPreference: 'omnivore',
    primaryGoal: 'stress-reduction'
  }
];

export const EMPTY_PROFILE: UserProfile = {
  id: 'profile-custom',
  name: 'New Wellness Seeker',
  username: 'wellness_user',
  age: 30,
  gender: 'prefer-not-to-say',
  heightCm: 170,
  weightKg: 68,
  bloodPressure: '120/80',
  activityLevel: 'moderate',
  chronicConditions: [],
  allergies: [],
  currentMedications: [],
  dietaryPreference: 'omnivore',
  primaryGoal: 'general-wellness'
};
