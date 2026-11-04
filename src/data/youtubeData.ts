import { YouTubeVideo } from '../types';

export const YOUTUBE_RECOMMENDATIONS_DATABASE: YouTubeVideo[] = [
  {
    id: 'yt-back-pain-mcgill',
    title: 'The McGill Big 3: Physical Therapist Guide to Low Back Stability',
    channelTitle: 'Squat University & Dr. Stuart McGill',
    duration: '14:20',
    thumbnail: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80',
    embedId: '2_e4I-brfqs',
    category: 'Physical Therapy',
    relevanceScore: 98
  },
  {
    id: 'yt-neck-chin-tucks',
    title: 'Relieve Desk Neck Strain & Suboccipital Headaches in 5 Minutes',
    channelTitle: 'Bob & Brad Physical Therapy',
    duration: '08:45',
    thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80',
    embedId: '4BwE3t_uO-4',
    category: 'Physical Therapy',
    relevanceScore: 96
  },
  {
    id: 'yt-gerd-acid-reflux-diet',
    title: 'The Evidence-Based GERD Protocol: Foods to Heal Acid Reflux',
    channelTitle: 'NutritionFacts.org - Dr. Michael Greger',
    duration: '11:15',
    thumbnail: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80',
    embedId: 'K9j1U2wL7Xk',
    category: 'Diet & Nutrition',
    relevanceScore: 94
  },
  {
    id: 'yt-sleep-huberman',
    title: 'Master Your Sleep & Reset Your Circadian Rhythm',
    channelTitle: 'Huberman Lab Essentials',
    duration: '18:30',
    thumbnail: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80',
    embedId: 'nm1TxQj9IsQ',
    category: 'Sleep & Stress',
    relevanceScore: 97
  },
  {
    id: 'yt-breathwork-vagus',
    title: 'Vagus Nerve Stimulation: 10-Minute Parasympathetic Reset',
    channelTitle: 'The Yoga Solution',
    duration: '10:05',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80',
    embedId: 'f-4vKj3kU7s',
    category: 'Breathwork & Yoga',
    relevanceScore: 93
  },
  {
    id: 'yt-anti-inflammatory-foods',
    title: 'Top 7 Anti-Inflammatory Foods That Actually Reduce Joint Pain',
    channelTitle: 'Doctor Mike & Dr. Will Bulsiewicz',
    duration: '12:40',
    thumbnail: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    embedId: 'gT2Xp9yHq8A',
    category: 'Diet & Nutrition',
    relevanceScore: 91
  },
  {
    id: 'yt-knee-mobility',
    title: 'Patellofemoral Pain Syndrome: Safe Glute & VMO Exercises',
    channelTitle: 'Precision Movement PT',
    duration: '13:50',
    thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80',
    embedId: '8jK6zW1e9xY',
    category: 'Physical Therapy',
    relevanceScore: 89
  },
  {
    id: 'yt-cough-honey-relief',
    title: 'Natural Cough Remedies: Why Honey & Steam Outperform Syrups',
    channelTitle: 'Mayo Clinic Health Minutes',
    duration: '06:22',
    thumbnail: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    embedId: 'W3_rG8k1vEw',
    category: 'Symptom Education',
    relevanceScore: 90
  }
];

export function getRecommendedVideosForQuery(query: string, categoryPreference?: string): YouTubeVideo[] {
  const q = query.toLowerCase();
  
  return YOUTUBE_RECOMMENDATIONS_DATABASE.filter(video => {
    const text = (video.title + ' ' + video.category + ' ' + video.channelTitle).toLowerCase();
    if (q.includes('back') || q.includes('spine') || q.includes('lumbar')) {
      return text.includes('back') || text.includes('mcgill') || text.includes('physical therapy');
    }
    if (q.includes('neck') || q.includes('headache') || q.includes('migraine')) {
      return text.includes('neck') || text.includes('headache') || text.includes('desk');
    }
    if (q.includes('acid') || q.includes('reflux') || q.includes('gerd') || q.includes('stomach') || q.includes('gut')) {
      return text.includes('reflux') || text.includes('gerd') || text.includes('nutrition') || text.includes('gut');
    }
    if (q.includes('sleep') || q.includes('insomnia') || q.includes('stress') || q.includes('anxiety')) {
      return text.includes('sleep') || text.includes('vagus') || text.includes('huberman') || text.includes('breathwork');
    }
    if (q.includes('knee') || q.includes('joint') || q.includes('inflammation')) {
      return text.includes('knee') || text.includes('joint') || text.includes('anti-inflammatory');
    }
    if (q.includes('cough') || q.includes('cold') || q.includes('throat')) {
      return text.includes('cough') || text.includes('symptom education');
    }
    return true;
  }).slice(0, 3);
}
