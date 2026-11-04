import { KnowledgeArticle } from '../types';

export const KNOWLEDGE_BASE: KnowledgeArticle[] = [
  {
    id: 'kb-migraine-tension',
    title: 'Tension Headaches & Cervicogenic Migraines',
    category: 'Neurological',
    symptoms: ['Bilateral dull ache', 'Neck stiffness', 'Tight band sensation across forehead', 'Eye strain', 'Temple pressure'],
    overview: 'Tension headaches are the most prevalent form of primary headache, predominantly exacerbated by suboccipital muscle spasm, prolonged static posture, dehydration, and prolonged blue-light exposure.',
    lifestyleGuidance: [
      'Implement the 20-20-20 rule for screens (every 20 mins, look 20 feet away for 20 seconds).',
      'Hydrate with electrolyte-balanced water (minimum 2.5L daily).',
      'Apply warm moist compresses to the trapezius and cervical spine for 15 minutes.',
      'Engage in 5 minutes of parasympathetic box breathing (4s in, 4s hold, 4s out, 4s hold).'
    ],
    dietaryGuidance: [
      'Eliminate known migraine triggers: aged cheeses, cured meats (nitrites), artificial sweeteners (aspartame), excess caffeine rebound.',
      'Incorporate magnesium-rich foods: pumpkin seeds, spinach, avocados, almonds.',
      'Ensure steady blood glucose by combining low-glycemic complex carbs with lean proteins and healthy fats.'
    ],
    movementGuidance: [
      'Gentle chin tucks: 3 sets of 10 repetitions to decompress the upper cervical joints.',
      'Levator scapulae and upper trapezius stretches: hold for 30 seconds per side without bouncing.',
      'Avoid high-impact jumping or heavy overhead pressing while acute headache persists.'
    ],
    redFlags: [
      'Sudden onset "thunderclap" headache reaching peak intensity within seconds.',
      'Headache accompanied by fever, stiff neck, confusion, or seizures.',
      'Focal neurological deficits: unilateral weakness, speech difficulty, or facial drooping.'
    ],
    evidenceLevel: 'Grade A (Strong Evidence)'
  },
  {
    id: 'kb-gerd-acid-reflux',
    title: 'Gastroesophageal Reflux (GERD) & Upper GI Dysmotility',
    category: 'Digestive',
    symptoms: ['Retrosternal burning / heartburn', 'Acid regurgitation', 'Globus sensation in throat', 'Post-meal fullness', 'Morning hoarseness'],
    overview: 'GERD arises from transient relaxations of the lower esophageal sphincter (LES), permitting acidic gastric contents to retrograde into the esophagus, commonly worsened by intra-abdominal pressure, delayed gastric emptying, and specific irritants.',
    lifestyleGuidance: [
      'Elevate the head of the bed by 6 inches (15 cm) using a wedge pillow, not stacked regular pillows.',
      'Maintain a strict 3-hour fast between your last meal and reclining to sleep.',
      'Avoid tight-fitting waistbands or restrictive clothing that elevates intragastric pressure.',
      'Eat in an unhurried, calm state—thoroughly chewing food 20-30 times per mouthful.'
    ],
    dietaryGuidance: [
      'Temporarily restrict LES-relaxing agents: peppermint, spearmint, chocolate, high-fat deep-fried foods, and concentrated tomato pastes.',
      'Minimize direct mucosal irritants: raw citrus juices, carbonated sodas, and pungent chili peppers.',
      'Emphasize demulcent and soothing foods: chamomile tea, deglycyrrhizinated licorice (DGL), steamed oatmeal, and bone or vegetable broths.'
    ],
    movementGuidance: [
      'Engage in a gentle 15-minute postprandial stroll (walking) to accelerate gastric motility.',
      'Avoid deep forward bends, inverted yoga poses (Down Dog, Headstand), or heavy abdominal crunches for 2.5 hours post-eating.',
      'Practice diaphragmatic breathing while seated upright.'
    ],
    redFlags: [
      'Progressive dysphagia (difficulty swallowing solid foods or liquids).',
      'Unexplained weight loss or recurrent vomiting.',
      'Melena (tarry black stools) or hematemesis (coffee-ground emesis).'
    ],
    evidenceLevel: 'Grade A (Strong Evidence)'
  },
  {
    id: 'kb-lumbar-strain',
    title: 'Mechanical Lower Back Pain & Lumbar Muscular Strain',
    category: 'Musculoskeletal',
    symptoms: ['Aching or stiffness in lower back', 'Muscle spasms in erector spinae', 'Pain exacerbated by prolonged sitting or bending', 'Difficulty standing upright initially'],
    overview: 'Mechanical low back strain is an acute or subacute microtrauma to the paraspinal muscles, ligaments, and lumbar facet joints. Prolonged sitting inhibits gluteal activation and causes hip flexor shortening, creating lumbar hyperlordosis or flexion intolerance.',
    lifestyleGuidance: [
      'Break up prolonged desk sitting every 45 minutes with a 2-minute posture reset.',
      'Optimize workstation ergonomics: lumbar support roll, knees at 90 degrees, feet flat on the floor.',
      'Sleep on your side with a supportive pillow between your knees, or on your back with a pillow under your knees.',
      'Apply cold packs for the initial 48 hours for acute spasm, transitioning to gentle warm moist heat thereafter.'
    ],
    dietaryGuidance: [
      'Prioritize systemic anti-inflammatory nutrition: wild-caught fatty fish (EPA/DHA), turmeric (curcumin with piperine), blueberries, and ginger.',
      'Maintain adequate hydration to support intervertebral disc turgor and tissue hydration.',
      'Limit ultra-processed refined sugars and high-omega-6 seed oils that elevate systemic pro-inflammatory cytokines.'
    ],
    movementGuidance: [
      'The "McGill Big 3" stabilization exercises: Modified Curl-up, Bird-Dog, and Side Plank.',
      'Cat-Cow spinal flossing through a pain-free range of motion (10 slow cycles).',
      'Glute bridges with neutral pelvic alignment to re-activate dormant posterior chain.',
      'STRICT CONTRAINDICATION: Avoid ballistic toe touches, heavy deadlifts, or rotational ballistic lumbar twists during acute flare-ups.'
    ],
    redFlags: [
      'Cauda equina signs: saddle anesthesia (numbness in groin/buttocks) or loss of bowel/bladder control.',
      'Progressive progressive foot drop or progressive lower-limb motor weakness.',
      'Night pain unalleviated by any positional adjustment.'
    ],
    evidenceLevel: 'Grade A (Strong Evidence)'
  },
  {
    id: 'kb-stress-insomnia',
    title: 'Autonomic Dysregulation, Cortisol Spike & Sleep-Onset Insomnia',
    category: 'Mental & Sleep',
    symptoms: ['Racing thoughts in bed', 'Difficulty falling asleep within 30 minutes', 'Waking up at 3-4 AM with pounding heart', 'Morning grogginess', 'Daytime irritability'],
    overview: 'Chronic psychological or ergonomic stress maintains hyperactivation of the sympathetic nervous system and the hypothalamic-pituitary-adrenal (HPA) axis, impeding natural evening melatonin secretion and elevating core temperature at night.',
    lifestyleGuidance: [
      'Secure 10-15 minutes of direct morning sunlight within 1 hour of waking to anchor the suprachiasmatic nucleus circadian clock.',
      'Establish a strict digital sunset: turn off screens or engage blue-blocking amber filters 90 minutes before bedtime.',
      'Keep the sleep sanctuary cool (65-68°F / 18-20°C) and completely pitch-dark.',
      'Physiological Sigh: two quick nasal inhalations followed by a long, slow oral exhalation (repeat 5 times to reset heart-rate variability).'
    ],
    dietaryGuidance: [
      'Cut off caffeine intake strictly by 12:00 PM (accounting for caffeine 6-8 hour half-life).',
      'Evening dinner: incorporate complex carbohydrates (e.g., sweet potato or brown rice) to stimulate gentle insulin release, facilitating tryptophan entry into the brain for melatonin synthesis.',
      'Herbal infusions: Passionflower, Chamomile, or Tart Cherry juice (natural phytomelatonin source).'
    ],
    movementGuidance: [
      'Perform moderate aerobic or resistance exercise during the morning or early afternoon.',
      'Avoid high-intensity HIIT workouts within 3 hours of sleep.',
      'Evening Restorative Yoga: Legs-Up-The-Wall pose (Viparita Karani) for 10 minutes to promote venous return and parasympathetic tone.'
    ],
    redFlags: [
      'Severe intractable insomnia lasting greater than 3 months causing severe cognitive impairment.',
      'Co-occurring severe depressive episodes, suicidal ideation, or panic disorders.'
    ],
    evidenceLevel: 'Grade A (Strong Evidence)'
  },
  {
    id: 'kb-chronic-fatigue',
    title: 'Cellular Fatigue, Post-Viral Malaise & Mitochondrial Sluggishness',
    category: 'Metabolic',
    symptoms: ['Persistent unrefreshing sleep', 'Post-exertional malaise (PEM)', 'Brain fog and delayed word recall', 'Afternoon energy crashes around 2-4 PM', 'Muscle weakness'],
    overview: 'Cellular fatigue reflects dysregulated mitochondrial ATP output, chronic low-grade immune activation, dysautonomia, or nutritional deficiencies (iron/ferritin, B12, vitamin D, thyroid hormone imbalance).',
    lifestyleGuidance: [
      'Practice strict energy envelope "pacing"—do not cycle between hyperactive days and complete crash days.',
      'Take 15-minute non-sleep deep rest (NSDR) or Yoga Nidra in the mid-afternoon instead of relying on stimulants.',
      'Audit indoor air quality and mold/allergen exposure in living quarters.'
    ],
    dietaryGuidance: [
      'Mitochondrial co-factor nutrition: leafy greens (folate), grass-fed proteins (carnitine, CoQ10), organ meats or legumes, and zinc.',
      'Check fasting ferritin and complete blood count; ensure iron adequacy before supplementing.',
      'Replace afternoon sugary snacks with healthy fats + protein (raw walnuts, pumpkin seeds, coconut butter) to prevent insulin-spike hypoglycemic crashes.'
    ],
    movementGuidance: [
      'Adopt heart-rate capped walking or restorative stretching (keep heart rate under 60% of max).',
      'Avoid anaerobic threshold training or sprint intervals if suffering from post-exertional crash.',
      'Gentle mobility flossing and ground-based Pilates.'
    ],
    redFlags: [
      'Fatigue associated with unexplained significant lymphadenopathy, unintentional weight loss, or persistent drenching night sweats.',
      'Sudden orthostatic syncope (fainting upon standing) or severe tachycardia.'
    ],
    evidenceLevel: 'Grade B (Clinical Consensus)'
  },
  {
    id: 'kb-respiratory-cough',
    title: 'Post-Viral Bronchial Hyperresponsiveness & Lingering Cough',
    category: 'Respiratory',
    symptoms: ['Dry hacking cough lasting 3+ weeks post-infection', 'Throat tickle triggered by cold air or speaking', 'Chest tightness without wheezing'],
    overview: 'Following viral upper respiratory tract infections, transient denudation of respiratory epithelial lining exposes sensory vagal C-fibers, resulting in prolonged hypersensitivity to thermal and chemical irritants.',
    lifestyleGuidance: [
      'Use an ultrasonic cool-mist humidifier in the bedroom (aim for 45-55% relative humidity).',
      'Perform nasal saline irrigation (Neti pot) with sterile or distilled warm saline twice daily.',
      'Wear a light scarf over nose and mouth when stepping into brisk cold dry air.'
    ],
    dietaryGuidance: [
      'Raw medical-grade buckwheat or manuka honey (1-2 teaspoons before bed)—clinically demonstrated superior to dextromethorphan in pediatric and adult cough trials.',
      'Warm infusions of grated fresh ginger root, lemon peel, and marshmallow root (rich in soothing mucilage).',
      'Avoid dairy products if experiencing excessive phlegm or mucosal congestion.'
    ],
    movementGuidance: [
      'Gentle nasal walking only; preserve airway warmth and humidification.',
      'Avoid intense aerobic running or vigorous cardio in cold temperatures while bronchospasm persists.'
    ],
    redFlags: [
      'Hemoptysis (coughing up blood or blood-tinged sputum).',
      'Resting shortness of breath, audible stridor, or cyanosis of lips.',
      'High recurring spikes of fever (>102°F / 38.9°C) with pleuritic chest pain.'
    ],
    evidenceLevel: 'Grade B (Clinical Consensus)'
  }
];
