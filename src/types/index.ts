export type TriageLevel = 'routine' | 'mild' | 'moderate' | 'urgent' | 'emergency';

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  age: number;
  gender: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  heightCm: number;
  weightKg: number;
  bloodPressure?: string;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'athlete';
  chronicConditions: string[];
  allergies: string[];
  currentMedications: string[];
  dietaryPreference: 'omnivore' | 'vegetarian' | 'vegan' | 'keto' | 'mediterranean' | 'low-fodmap' | 'gluten-free';
  primaryGoal: 'pain-relief' | 'recovery' | 'stress-reduction' | 'energy-boost' | 'gut-health' | 'general-wellness';
}

export interface AgentMemory {
  symptomContext?: string;
  lifestyleContext?: string;
  dietContext?: string;
  fitnessContext?: string;
  ragContext?: string[];
  triageLevel?: TriageLevel;
  redFlags?: string[];
}

export type AgentRole = 'symptom' | 'lifestyle' | 'diet' | 'fitness' | 'orchestrator';

export interface AgentStepResult {
  role: AgentRole;
  title: string;
  summary: string;
  fullContent: string;
  keyPoints: string[];
  triageIndicator?: TriageLevel;
  timestamp: number;
}

export interface ConsultationResponse {
  id: string;
  timestamp: number;
  query: string;
  severityRating: number; // 1-10
  duration: string;
  triageLevel: TriageLevel;
  redFlags: string[];
  executiveSummary: string;
  agentResults: {
    symptom: AgentStepResult;
    lifestyle: AgentStepResult;
    diet: AgentStepResult;
    fitness: AgentStepResult;
  };
  synthesis: {
    immediateActions: string[];
    sevenDayPlan: string[];
    whenToSeeDoctor: string[];
    disclaimer: string;
  };
  recommendedVideos: YouTubeVideo[];
  ragSources: string[];
  userProfileSnapshot: Partial<UserProfile>;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  channelTitle: string;
  duration: string;
  thumbnail: string;
  embedId: string;
  category: 'Physical Therapy' | 'Diet & Nutrition' | 'Sleep & Stress' | 'Symptom Education' | 'Breathwork & Yoga';
  relevanceScore: number;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: 'Neurological' | 'Digestive' | 'Musculoskeletal' | 'Mental & Sleep' | 'Respiratory' | 'Metabolic';
  symptoms: string[];
  overview: string;
  lifestyleGuidance: string[];
  dietaryGuidance: string[];
  movementGuidance: string[];
  redFlags: string[];
  evidenceLevel: 'Grade A (Strong Evidence)' | 'Grade B (Clinical Consensus)' | 'Grade C (Emerging Evidence)';
}
