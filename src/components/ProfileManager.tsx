import React, { useState } from 'react';
import { 
  User, 
  Scale, 
  Heart, 
  ShieldAlert, 
  Pill, 
  Utensils, 
  Target, 
  Save, 
  CheckCircle2, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { UserProfile } from '../types';
import { DEFAULT_PROFILES, EMPTY_PROFILE } from '../data/defaultProfiles';

interface ProfileManagerProps {
  currentProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  onSelectPreset: (profile: UserProfile) => void;
}

export const ProfileManager: React.FC<ProfileManagerProps> = ({
  currentProfile,
  onSaveProfile,
  onSelectPreset
}) => {
  const [form, setForm] = useState<UserProfile>(currentProfile);
  const [allergyInput, setAllergyInput] = useState('');
  const [conditionInput, setConditionInput] = useState('');
  const [medInput, setMedInput] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Auto calculate BMI
  const heightMeters = form.heightCm / 100;
  const bmi = heightMeters > 0 ? (form.weightKg / (heightMeters * heightMeters)).toFixed(1) : '0';
  const bmiValue = parseFloat(bmi);
  let bmiCategory = 'Normal weight';
  let bmiColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
  if (bmiValue < 18.5) {
    bmiCategory = 'Underweight';
    bmiColor = 'text-amber-700 bg-amber-50 border-amber-200';
  } else if (bmiValue >= 25 && bmiValue < 30) {
    bmiCategory = 'Overweight';
    bmiColor = 'text-amber-700 bg-amber-50 border-amber-200';
  } else if (bmiValue >= 30) {
    bmiCategory = 'Obesity Class';
    bmiColor = 'text-red-700 bg-red-50 border-red-200';
  }

  const handleAddAllergy = () => {
    if (allergyInput.trim() && !form.allergies.includes(allergyInput.trim())) {
      setForm({ ...form, allergies: [...form.allergies, allergyInput.trim()] });
      setAllergyInput('');
    }
  };

  const handleRemoveAllergy = (item: string) => {
    setForm({ ...form, allergies: form.allergies.filter(a => a !== item) });
  };

  const handleAddCondition = () => {
    if (conditionInput.trim() && !form.chronicConditions.includes(conditionInput.trim())) {
      setForm({ ...form, chronicConditions: [...form.chronicConditions, conditionInput.trim()] });
      setConditionInput('');
    }
  };

  const handleRemoveCondition = (item: string) => {
    setForm({ ...form, chronicConditions: form.chronicConditions.filter(c => c !== item) });
  };

  const handleAddMed = () => {
    if (medInput.trim() && !form.currentMedications.includes(medInput.trim())) {
      setForm({ ...form, currentMedications: [...form.currentMedications, medInput.trim()] });
      setMedInput('');
    }
  };

  const handleRemoveMed = (item: string) => {
    setForm({ ...form, currentMedications: form.currentMedications.filter(m => m !== item) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Header & Presets */}
      <div className="space-y-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold mb-2">
            <User className="w-3.5 h-3.5 text-emerald-600" />
            <span>Persistent Patient Context Layer</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Personal Health Profile
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Arogya's multi-agent pipeline reads your health parameters, dietary restrictions, and allergies 
            to personalize every consultation and prevent contraindications.
          </p>
        </div>

        {/* Quick Demo Profile Presets */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <span>Or load a demo profile to test:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {DEFAULT_PROFILES.map(preset => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setForm(preset);
                  onSelectPreset(preset);
                }}
                className={`p-2.5 rounded-lg border text-left transition-all ${
                  form.id === preset.id 
                    ? 'border-emerald-600 bg-white ring-2 ring-emerald-600/20 shadow-xs' 
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <p className="text-xs font-bold text-slate-900">{preset.name}</p>
                <p className="text-[11px] text-slate-500 truncate">
                  {preset.age}y • {preset.activityLevel} • {preset.dietaryPreference}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Profile Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        
        {/* Basic Demographics */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-2 mb-4">
            <User className="w-4 h-4 text-emerald-600" />
            <span>1. Identity & Biological Demographics</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Age</label>
              <input
                type="number"
                min="1"
                max="120"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Biological Sex</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value as any })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>
          </div>
        </div>

        {/* Biometrics & BMI */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-2 mb-4">
            <Scale className="w-4 h-4 text-teal-600" />
            <span>2. Biometrics & Calculated BMI</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Height (cm)</label>
              <input
                type="number"
                min="50"
                max="250"
                value={form.heightCm}
                onChange={(e) => setForm({ ...form, heightCm: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Weight (kg)</label>
              <input
                type="number"
                min="20"
                max="300"
                value={form.weightKg}
                onChange={(e) => setForm({ ...form, weightKg: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase">Calculated BMI</p>
                <p className="text-xl font-extrabold text-slate-900">{bmi}</p>
              </div>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${bmiColor}`}>
                {bmiCategory}
              </span>
            </div>
          </div>
        </div>

        {/* Lifestyle & Dietary Preferences */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-2 mb-4">
            <Utensils className="w-4 h-4 text-cyan-600" />
            <span>3. Lifestyle & Nutrition Preferences</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Daily Activity Level</label>
              <select
                value={form.activityLevel}
                onChange={(e) => setForm({ ...form, activityLevel: e.target.value as any })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              >
                <option value="sedentary">Sedentary (Desk Job)</option>
                <option value="light">Light Activity (1-2 days/wk)</option>
                <option value="moderate">Moderate Exercise (3-5 days/wk)</option>
                <option value="active">Active (Daily Training)</option>
                <option value="athlete">High-Performance Athlete</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Dietary Style</label>
              <select
                value={form.dietaryPreference}
                onChange={(e) => setForm({ ...form, dietaryPreference: e.target.value as any })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              >
                <option value="omnivore">Omnivore / Balanced</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
                <option value="mediterranean">Mediterranean Anti-Inflammatory</option>
                <option value="keto">Ketogenic</option>
                <option value="low-fodmap">Low-FODMAP (IBS friendly)</option>
                <option value="gluten-free">Strict Gluten-Free</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Wellness Goal</label>
              <select
                value={form.primaryGoal}
                onChange={(e) => setForm({ ...form, primaryGoal: e.target.value as any })}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              >
                <option value="pain-relief">Pain Relief & Recovery</option>
                <option value="stress-reduction">Stress & Sleep Optimization</option>
                <option value="gut-health">Digestive / Gut Health</option>
                <option value="energy-boost">Cellular Energy & Anti-Fatigue</option>
                <option value="general-wellness">Holistic Longevity & Wellness</option>
              </select>
            </div>
          </div>
        </div>

        {/* Allergies & Clinical History */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center space-x-2 border-b border-slate-100 pb-2 mb-4">
            <ShieldAlert className="w-4 h-4 text-red-500" />
            <span>4. Allergies & Clinical Pre-existing Conditions</span>
          </h3>

          <div className="space-y-4">
            {/* Allergies */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Food & Substance Allergies (Diet Agent will strictly avoid these)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={allergyInput}
                  onChange={(e) => setAllergyInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddAllergy(); } }}
                  placeholder="e.g. Peanuts, Shellfish, Sulfa, Lactose..."
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm"
                />
                <button
                  type="button"
                  onClick={handleAddAllergy}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold text-xs rounded-lg hover:bg-slate-200"
                >
                  Add Allergy
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.allergies.map(a => (
                  <span key={a} className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-red-50 text-red-700 border border-red-200 text-xs font-medium">
                    <span>{a}</span>
                    <button type="button" onClick={() => handleRemoveAllergy(a)} className="hover:text-red-900">×</button>
                  </span>
                ))}
                {form.allergies.length === 0 && (
                  <span className="text-xs text-slate-400 italic">No allergies declared.</span>
                )}
              </div>
            </div>

            {/* Chronic Conditions */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Known Chronic Conditions or Prior Injuries
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={conditionInput}
                  onChange={(e) => setConditionInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddCondition(); } }}
                  placeholder="e.g. GERD, Lumbar disc herniation, Asthma, Hypertension..."
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm"
                />
                <button
                  type="button"
                  onClick={handleAddCondition}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold text-xs rounded-lg hover:bg-slate-200"
                >
                  Add Condition
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.chronicConditions.map(c => (
                  <span key={c} className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-xs font-medium">
                    <span>{c}</span>
                    <button type="button" onClick={() => handleRemoveCondition(c)} className="hover:text-amber-950">×</button>
                  </span>
                ))}
                {form.chronicConditions.length === 0 && (
                  <span className="text-xs text-slate-400 italic">No chronic conditions declared.</span>
                )}
              </div>
            </div>

            {/* Current Medications & Supplements */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Current Medications & Daily Supplements
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={medInput}
                  onChange={(e) => setMedInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddMed(); } }}
                  placeholder="e.g. Magnesium Glycinate, Vitamin D3, Omeprazole..."
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm"
                />
                <button
                  type="button"
                  onClick={handleAddMed}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold text-xs rounded-lg hover:bg-slate-200"
                >
                  Add Item
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.currentMedications.map(m => (
                  <span key={m} className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200 text-xs font-medium">
                    <span>{m}</span>
                    <button type="button" onClick={() => handleRemoveMed(m)} className="hover:text-blue-900">×</button>
                  </span>
                ))}
                {form.currentMedications.length === 0 && (
                  <span className="text-xs text-slate-400 italic">No current medications listed.</span>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setForm(EMPTY_PROFILE)}
            className="flex items-center space-x-1.5 text-xs text-slate-500 hover:text-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Blank Profile</span>
          </button>

          <div className="flex items-center space-x-3">
            {savedSuccess && (
              <span className="flex items-center space-x-1 text-xs text-emerald-600 font-semibold animate-in fade-in">
                <CheckCircle2 className="w-4 h-4" />
                <span>Profile updated & synchronized!</span>
              </span>
            )}
            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-md shadow-emerald-600/20 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save Health Profile</span>
            </button>
          </div>
        </div>

      </form>

    </div>
  );
};
