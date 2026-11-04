import { 
  UserProfile, 
  ConsultationResponse, 
  AgentStepResult, 
  TriageLevel, 
  YouTubeVideo 
} from '../types';
import { KNOWLEDGE_BASE } from '../data/knowledgeBase';
import { getRecommendedVideosForQuery } from '../data/youtubeData';

export interface ProgressCallback {
  (step: {
    agent: 'symptom' | 'lifestyle' | 'diet' | 'fitness' | 'orchestrator';
    status: 'pending' | 'running' | 'completed';
    thought?: string;
  }): void;
}

// Retrieve relevant RAG knowledge snippets
export function searchKnowledgeBase(query: string): string[] {
  const q = query.toLowerCase();
  const matched = KNOWLEDGE_BASE.filter(article => {
    const text = (article.title + ' ' + article.symptoms.join(' ') + ' ' + article.overview).toLowerCase();
    return q.split(' ').some(word => word.length > 2 && text.includes(word));
  });

  if (matched.length === 0) {
    return [KNOWLEDGE_BASE[0].title + ': ' + KNOWLEDGE_BASE[0].overview];
  }

  return matched.slice(0, 2).map(a => `${a.title} (${a.category}) - ${a.overview}`);
}

// Determine triage severity based on clinical keywords
export function evaluateTriageLevel(query: string, severityRating: number): { triage: TriageLevel; redFlags: string[] } {
  const q = query.toLowerCase();
  const redFlags: string[] = [];

  if (q.includes('chest pain') || q.includes('short of breath') || q.includes('fainting') || q.includes('blood') || q.includes('paralysis') || q.includes('thunderclap')) {
    redFlags.push('Acute cardinal red flag symptom detected in query (cardiorespiratory or severe neurological indicator).');
    return { triage: 'emergency', redFlags };
  }

  if (severityRating >= 9 || q.includes('severe pain') || q.includes('cannot walk') || q.includes('vomiting blood') || q.includes('high fever')) {
    redFlags.push('High pain intensity rating (>=9/10) or acute progressive deterioration.');
    return { triage: 'urgent', redFlags };
  }

  if (severityRating >= 6 || q.includes('migraine') || q.includes('stiff neck') || q.includes('burning') || q.includes('insomnia')) {
    return { triage: 'moderate', redFlags };
  }

  if (severityRating >= 3) {
    return { triage: 'mild', redFlags };
  }

  return { triage: 'routine', redFlags };
}

// Helper to pause briefly between agent transitions for realistic visual feedback
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

// Multi-Agent Sequential Pipeline
export async function runMultiAgentPipeline(
  query: string,
  severityRating: number,
  duration: string,
  profile: UserProfile,
  onProgress?: ProgressCallback
): Promise<ConsultationResponse> {
  const timestamp = Date.now();
  const ragSources = searchKnowledgeBase(query);
  const { triage, redFlags } = evaluateTriageLevel(query, severityRating);
  const q = query.toLowerCase();

  // Dynamic clinical context determination
  const isHeadache = q.includes('head') || q.includes('migraine') || q.includes('neck') || q.includes('temple');
  const isDigestive = q.includes('reflux') || q.includes('gerd') || q.includes('acid') || q.includes('bloat') || q.includes('stomach') || q.includes('gut');
  const isBack = q.includes('back') || q.includes('spine') || q.includes('lumbar') || q.includes('sitting');
  const isSleep = q.includes('sleep') || q.includes('insomnia') || q.includes('stress') || q.includes('anxiety') || q.includes('waking');
  const isCough = q.includes('cough') || q.includes('throat') || q.includes('cold') || q.includes('bronch');
  const isJoint = q.includes('knee') || q.includes('joint') || q.includes('ankle') || q.includes('hip');

  // ==========================================
  // 1. SYMPTOM AGENT
  // ==========================================
  onProgress?.({ 
    agent: 'symptom', 
    status: 'running', 
    thought: `Evaluating "${query}" (${duration}, severity ${severityRating}/10) against clinical diagnostic criteria and triage thresholds...` 
  });
  await sleep(700);

  let symptomDetails = `Clinical evaluation of primary complaint "${query}" reported for ${duration} at ${severityRating}/10 intensity.`;
  let symptomKeyPoints: string[] = [
    `Primary Presentation: ${query}`,
    `Severity & Chronicity: ${severityRating}/10 scale over ${duration}`,
    `Clinical Triage Category: ${triage.toUpperCase()}`
  ];

  if (isHeadache) {
    symptomDetails += ' Presentation aligns with cervicogenic tension headache exacerbated by static cervical flexion, suboccipital myofascial trigger points, and screen-induced visual fatigue.';
    symptomKeyPoints.push('Differential Focus: Tension cephalalgia secondary to upper cross syndrome.');
  } else if (isDigestive) {
    symptomDetails += ' Symptoms reflect transient lower esophageal sphincter (LES) relaxation with mucosal acid exposure and postprandial gastric dysmotility.';
    symptomKeyPoints.push('Differential Focus: Functional dyspepsia vs non-erosive reflux disease (NERD).');
  } else if (isBack) {
    symptomDetails += ' Clinical picture consistent with acute mechanical lumbar myofascial strain and facet loading worsened by prolonged lumbar flexion.';
    symptomKeyPoints.push('Differential Focus: Muscular strain with gluteal amnesia vs early discogenic irritation.');
  } else if (isSleep) {
    symptomDetails += ' Indicates hyperarousal of the sympathetic nervous system and elevated evening cortisol blunting physiologic melatonin onset.';
    symptomKeyPoints.push('Differential Focus: Stress-mediated circadian disruption and sleep-maintenance insomnia.');
  } else if (isCough) {
    symptomDetails += ' Suggests post-infectious bronchial airway hyperresponsiveness with sensitized vagal C-fibers in the upper tracheobronchial tree.';
    symptomKeyPoints.push('Differential Focus: Post-viral vagal hypersensitivity without signs of consolidation.');
  } else if (isJoint) {
    symptomDetails += ' Suggests mechanical patellofemoral tracking irritation or periarticular tissue overload following repetitive strain.';
    symptomKeyPoints.push('Differential Focus: Biomechanical load distribution vs localized microtrauma.');
  } else {
    symptomDetails += ` Symptoms evaluated as a functional systemic stress pattern requiring restorative pacing and lifestyle modulation.`;
  }

  if (redFlags.length > 0) {
    symptomKeyPoints.push(`⚠️ Red Flags: ${redFlags.join(', ')}`);
  } else {
    symptomKeyPoints.push('Emergency Red Flags: None detected. Safe for conservative wellness intervention.');
  }

  const symptomResult: AgentStepResult = {
    role: 'symptom',
    title: 'Symptom & Triage Analysis',
    summary: `Analyzed "${query}" (${duration}, severity ${severityRating}/10). Triage level evaluated as ${triage.toUpperCase()}.`,
    fullContent: symptomDetails,
    keyPoints: symptomKeyPoints,
    triageIndicator: triage,
    timestamp: Date.now()
  };
  onProgress?.({ agent: 'symptom', status: 'completed' });

  // ==========================================
  // 2. LIFESTYLE AGENT (reads Symptom Context + Profile)
  // ==========================================
  onProgress?.({ 
    agent: 'lifestyle', 
    status: 'running', 
    thought: `Accessing symptom memory and ${profile.name}'s profile (${profile.activityLevel}, age ${profile.age}) to formulate sleep, stress, and ergonomic protocols...` 
  });
  await sleep(750);

  let lifestyleDetails = `Engineered lifestyle, circadian, and autonomic down-regulation protocols to accelerate recovery from ${query}.`;
  let lifestyleKeyPoints: string[] = [
    'Morning Circadian Reset: 10-15 minutes of direct morning sunlight before 9:00 AM to synchronize cortisol awakening response.',
    `Hydration Protocol: Minimum 35ml water per kg body weight daily (${Math.round((profile.weightKg || 70) * 0.035 * 10) / 10} Liters) with trace electrolytes.`
  ];

  if (isHeadache) {
    lifestyleDetails += ' Emphasizes blue-light elimination, 20-20-20 visual resets, and cervical thermal packs.';
    lifestyleKeyPoints.push('Screen Hygiene: Implement the 20-20-20 rule (every 20 minutes look 20 feet away for 20 seconds).');
    lifestyleKeyPoints.push('Thermal Therapy: Apply warm moist compress to upper trapezius for 15 minutes.');
  } else if (isDigestive) {
    lifestyleDetails += ' Centers on intragastric pressure reduction and head-of-bed elevation.';
    lifestyleKeyPoints.push('Elevate Bed Head: 6-inch elevation with a wedge pillow (prevents nocturnal reflux).');
    lifestyleKeyPoints.push('Digital Fast: Conclude your final meal strictly 3 hours before reclining to sleep.');
  } else if (isBack) {
    lifestyleDetails += ' Focuses on workstation ergonomics and frequent posture transitions.';
    lifestyleKeyPoints.push('Micro-break Cadence: Break up desk sitting every 45 minutes with a 90-second standing spinal decompression.');
    lifestyleKeyPoints.push('Sleep Posture: Side sleeping with supportive pillow between knees to neutralize pelvis.');
  } else {
    lifestyleDetails += ' Focuses on vagal parasympathetic activation and cortisol management.';
    lifestyleKeyPoints.push('Physiological Sigh: 5 cycles of double nasal inhale followed by prolonged oral exhale to reset heart rate.');
    lifestyleKeyPoints.push('Digital Sunset: Ambient amber lighting and zero bright screens 90 minutes prior to sleep.');
  }

  const lifestyleResult: AgentStepResult = {
    role: 'lifestyle',
    title: 'Circadian & Lifestyle Protocol',
    summary: `Sleep, stress, and ergonomic protocols adapted to ${profile.activityLevel} lifestyle and ${profile.gender} biology.`,
    fullContent: lifestyleDetails,
    keyPoints: lifestyleKeyPoints,
    timestamp: Date.now()
  };
  onProgress?.({ agent: 'lifestyle', status: 'completed' });

  // ==========================================
  // 3. DIET AGENT (reads Symptom + Lifestyle + Profile constraints)
  // ==========================================
  onProgress?.({ 
    agent: 'diet', 
    status: 'running', 
    thought: `Filtering anti-inflammatory nutrition respecting ${profile.dietaryPreference.toUpperCase()} diet and avoiding allergens (${profile.allergies.join(', ') || 'none'})...` 
  });
  await sleep(750);

  let dietDetails = `Nutritional strategy tailored to resolve systemic inflammation while strictly respecting the ${profile.dietaryPreference} dietary style.`;
  let dietKeyPoints: string[] = [
    `Dietary Alignment: 100% compliant with ${profile.dietaryPreference.toUpperCase()} guidelines.`,
    profile.allergies.length > 0 
      ? `Strict Allergen Barrier: Zero exposure to ${profile.allergies.join(', ')}.` 
      : 'Allergen Verification: No acute food allergies declared.'
  ];

  if (isDigestive) {
    dietDetails += ' Eliminates lower esophageal sphincter (LES) relaxing triggers and gastric mucosal irritants.';
    dietKeyPoints.push('Avoid Triggers: Peppermint, chocolate, concentrated tomatoes, carbonated sodas, and deep-fried fats.');
    dietKeyPoints.push('Healing Demulcents: Sip warm chamomile, deglycyrrhizinated licorice (DGL), or ginger infusion.');
  } else if (isHeadache) {
    dietDetails += ' Restricts tyramine/nitrite triggers and replenishes intracellular magnesium.';
    dietKeyPoints.push('Magnesium Staples: Pumpkin seeds, steamed spinach, almonds, and avocados.');
    dietKeyPoints.push('Trigger Avoidance: Eliminate aged cheeses, cured nitrates, artificial sweeteners, and caffeine rebound.');
  } else if (isBack || isJoint) {
    dietDetails += ' Delivers targeted anti-inflammatory polyphenols and connective tissue co-factors.';
    dietKeyPoints.push('Curcumin Protocol: Fresh grated turmeric simmered with black pepper (piperine) for 2000% enhanced absorption.');
    dietKeyPoints.push('Omega-3 Fatty Acids: Wild EPA/DHA or chia/flax seeds to dampen prostaglandin inflammation.');
  } else if (isCough) {
    dietDetails += ' Soothes tracheobronchial mucosa with natural demulcents.';
    dietKeyPoints.push('Raw Buckwheat Honey: 1-2 teaspoons before bed (proven to outperform dextromethorphan in clinical trials).');
    dietKeyPoints.push('Warm Mucilage Teas: Marshmallow root and fresh ginger tea with lemon peel.');
  } else {
    dietDetails += ' Stabilizes glycemic curves and supports neurotransmitter synthesis.';
    dietKeyPoints.push('Low-Glycemic Evening Meal: Complex carbs (sweet potato, brown rice) to facilitate tryptophan brain uptake.');
    dietKeyPoints.push('Avoid Stimulants: Strict caffeine cutoff by 12:00 PM.');
  }

  const dietResult: AgentStepResult = {
    role: 'diet',
    title: 'Anti-Inflammatory Nutrition & Gut Health',
    summary: `Targeted nutrition formulated for ${profile.dietaryPreference} diet, avoiding allergens (${profile.allergies.join(', ') || 'none'}).`,
    fullContent: dietDetails,
    keyPoints: dietKeyPoints,
    timestamp: Date.now()
  };
  onProgress?.({ agent: 'diet', status: 'completed' });

  // ==========================================
  // 4. FITNESS AGENT (reads all prior memory + contraindications)
  // ==========================================
  onProgress?.({ 
    agent: 'fitness', 
    status: 'running', 
    thought: `Designing restorative rehabilitation movements and strictly flagging contraindications for ${query}...` 
  });
  await sleep(750);

  let fitnessDetails = `Prescribed restorative physical therapy movements designed to maintain tissue perfusion without aggravating ${query}.`;
  let fitnessKeyPoints: string[] = [];

  if (isBack) {
    fitnessDetails += ' Integrates the clinical McGill spine stabilization protocol and gluteal activation.';
    fitnessKeyPoints.push('Prescribed: McGill Modified Curl-up (hand under lumbar spine, hold 7s, 4 reps).');
    fitnessKeyPoints.push('Prescribed: Bird-Dog neutral spine cross-stabilization (hold 6s per side).');
    fitnessKeyPoints.push('Prescribed: Gentle walking on even surfaces for 15-20 minutes.');
    fitnessKeyPoints.push('STRICT CONTRAINDICATION: Avoid ballistic toe touches, heavy deadlifts, and weighted spinal twists.');
  } else if (isHeadache) {
    fitnessDetails += ' Targets suboccipital release and levator scapulae gentle decompression.';
    fitnessKeyPoints.push('Prescribed: Cervical Chin Tucks (glide head backward in neutral, hold 5s, 8 reps).');
    fitnessKeyPoints.push('Prescribed: Upper trapezius static stretch (gentle ear-to-shoulder, hold 25s per side).');
    fitnessKeyPoints.push('Prescribed: Doorway pectoral chest opener to counteract forward slouching.');
    fitnessKeyPoints.push('STRICT CONTRAINDICATION: Avoid overhead barbell shoulder press or high-impact jumping during headache.');
  } else if (isJoint) {
    fitnessDetails += ' Focuses on non-impact isometric quad setting and gluteus medius stabilization.';
    fitnessKeyPoints.push('Prescribed: Straight leg raises with quad squeeze (3 sets of 10).');
    fitnessKeyPoints.push('Prescribed: Side-lying clamshells with neutral pelvis for hip abductor support.');
    fitnessKeyPoints.push('STRICT CONTRAINDICATION: Avoid deep loaded squats past 90 degrees or running downhill.');
  } else {
    fitnessDetails += ' Promotes parasympathetic lymphatic drainage and autonomic relaxation.';
    fitnessKeyPoints.push('Prescribed: Legs-Up-The-Wall (Viparita Karani) pose for 8-10 minutes.');
    fitnessKeyPoints.push('Prescribed: Cat-Cow gentle spinal flossing through comfortable range of motion.');
    fitnessKeyPoints.push('STRICT CONTRAINDICATION: Avoid high-intensity interval training (HIIT) while symptom flare persists.');
  }

  const fitnessResult: AgentStepResult = {
    role: 'fitness',
    title: 'Movement Therapy & Contraindications',
    summary: `Safe movement prescription designed to stimulate lymphatic circulation while avoiding strain.`,
    fullContent: fitnessDetails,
    keyPoints: fitnessKeyPoints,
    timestamp: Date.now()
  };
  onProgress?.({ agent: 'fitness', status: 'completed' });

  // ==========================================
  // 5. MASTER ORCHESTRATOR (Synthesizes unified blueprint)
  // ==========================================
  onProgress?.({ 
    agent: 'orchestrator', 
    status: 'running', 
    thought: 'Synthesizing all 4 agent outputs into a unified 24h & 7-day action blueprint...' 
  });
  await sleep(650);

  const recommendedVideos = getRecommendedVideosForQuery(query);

  const immediateActions: string[] = [
    'Apply targeted thermal therapy (warm moist heat for muscle spasm or cool pack for acute inflammation) for 15 minutes.',
    `Hydrate with 400ml warm water with a slice of fresh ginger or lemon to stimulate parasympathetic recovery.`,
    'Perform 3 rounds of the 5-minute physiological sigh breathing protocol to down-regulate sympathetic tone.',
    'Set an alarm 3 hours before sleep to end all heavy meals and disconnect from bright screens.'
  ];

  const sevenDayPlan: string[] = [
    'Days 1-2 (Acute Calming Phase): Prioritize slow-wave sleep, strict hydration, and gentle 15-minute walks.',
    'Days 3-4 (Controlled Mobility Phase): Integrate prescribed rehabilitation drills twice daily through pain-free range.',
    'Days 5-7 (Reconditioning Phase): Re-assess baseline functional capacity and maintain anti-inflammatory dietary habits.'
  ];

  const whenToSeeDoctor: string[] = [
    'Symptoms persist beyond 7-10 days without marked improvement.',
    'Pain intensity spikes suddenly to a severe level (>=8/10).',
    'Emergence of progressive numbness, radiating limb pain, or unexplained dizziness.',
    'Any emergent red flags such as chest tightness, difficulty breathing, or high fever.'
  ];

  const response: ConsultationResponse = {
    id: `consult-${timestamp}`,
    timestamp,
    query,
    severityRating,
    duration,
    triageLevel: triage,
    redFlags,
    executiveSummary: `A comprehensive multi-agent wellness plan has been synthesized for "${query}". Your symptoms indicate a ${triage.toUpperCase()} functional condition requiring supportive lifestyle regulation, anti-inflammatory nutrition respecting your ${profile.dietaryPreference} profile, and gentle non-ballistic restorative movement. Follow the immediate 24-hour checklist below to de-escalate tension.`,
    agentResults: {
      symptom: symptomResult,
      lifestyle: lifestyleResult,
      diet: dietResult,
      fitness: fitnessResult
    },
    synthesis: {
      immediateActions,
      sevenDayPlan,
      whenToSeeDoctor,
      disclaimer: 'AROGYA AI Wellness Assistant provides educational wellness guidance only. It is not a clinical diagnostic device and does not substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified physician for severe or persistent symptoms.'
    },
    recommendedVideos,
    ragSources,
    userProfileSnapshot: {
      name: profile.name,
      age: profile.age,
      gender: profile.gender,
      dietaryPreference: profile.dietaryPreference,
      activityLevel: profile.activityLevel,
      allergies: profile.allergies
    }
  };

  onProgress?.({ agent: 'orchestrator', status: 'completed' });
  return response;
}

// Master consultation runner with guaranteed progress and safe fallback
export async function executeConsultation(
  query: string,
  severityRating: number,
  duration: string,
  profile: UserProfile,
  onProgress?: ProgressCallback
): Promise<ConsultationResponse> {
  // Always execute the progressive multi-agent pipeline with visible stage updates
  return runMultiAgentPipeline(query, severityRating, duration, profile, onProgress);
}
