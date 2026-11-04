import React, { useState } from 'react';
import { 
  Sparkles, 
  Activity, 
  Moon, 
  Utensils, 
  Dumbbell, 
  Layers, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Play, 
  Download, 
  Printer, 
  RotateCcw, 
  ChevronDown, 
  ChevronUp, 
  Flame, 
  User,
  HeartPulse,
  Share2
} from 'lucide-react';
import { 
  UserProfile, 
  ConsultationResponse, 
  TriageLevel, 
  YouTubeVideo 
} from '../types';
import { executeConsultation, ProgressCallback } from '../services/multiAgentEngine';

interface WellnessConsultationProps {
  currentProfile: UserProfile;
  onSaveToHistory: (consultation: ConsultationResponse) => void;
  onOpenVideoModal: (video: YouTubeVideo) => void;
  onNavigateToProfile: () => void;
}

export const WellnessConsultation: React.FC<WellnessConsultationProps> = ({
  currentProfile,
  onSaveToHistory,
  onOpenVideoModal,
  onNavigateToProfile
}) => {
  const [query, setQuery] = useState('');
  const [severityRating, setSeverityRating] = useState<number>(5);
  const [duration, setDuration] = useState<string>('1-3 Days');
  const [loading, setLoading] = useState(false);
  
  // Pipeline stage tracking
  const [activeStep, setActiveStep] = useState<string>('idle');
  const [stepThought, setStepThought] = useState<string>('');
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  
  // Completed result
  const [result, setResult] = useState<ConsultationResponse | null>(null);
  const [completedActions, setCompletedActions] = useState<Record<string, boolean>>({});
  const [expandedAgent, setExpandedAgent] = useState<'symptom' | 'lifestyle' | 'diet' | 'fitness' | 'all'>('all');
  const [savedNotification, setSavedNotification] = useState(false);

  const quickSymptoms = [
    { label: 'Tension Headache & Neck Stiffness', duration: '1-3 Days', severity: 5 },
    { label: 'Post-Meal Acid Reflux & Bloating', duration: '< 24 Hours', severity: 6 },
    { label: 'Lumbar Back Spasm from Sitting', duration: '1-2 Weeks', severity: 7 },
    { label: '3 AM Stress Awakening & Racing Pulse', duration: '1-2 Weeks', severity: 6 },
    { label: 'Post-Viral Lingering Dry Cough', duration: 'Over a Month', severity: 4 },
    { label: 'Patellofemoral Knee Discomfort', duration: '1-2 Weeks', severity: 5 }
  ];

  const handleQuickSymptom = (item: typeof quickSymptoms[0]) => {
    setQuery(item.label);
    setDuration(item.duration);
    setSeverityRating(item.severity);
  };

  const handleStartConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResult(null);
    setCompletedSteps([]);
    setActiveStep('symptom');
    setStepThought('Initializing Arogya multi-agent framework...');

    const progressHandler: ProgressCallback = (step) => {
      if (step.status === 'running') {
        setActiveStep(step.agent);
        if (step.thought) {
          setStepThought(step.thought);
        }
      } else if (step.status === 'completed') {
        setCompletedSteps(prev => [...new Set([...prev, step.agent])]);
      }
    };

    try {
      const consultation = await executeConsultation(
        query.trim(),
        severityRating,
        duration,
        currentProfile,
        progressHandler
      );
      setResult(consultation);
      onSaveToHistory(consultation);
    } catch (error) {
      console.error('Consultation failed:', error);
    } finally {
      setLoading(false);
      setActiveStep('idle');
    }
  };

  const toggleActionItem = (index: number) => {
    setCompletedActions(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const getTriageTheme = (triage: TriageLevel) => {
    switch (triage) {
      case 'emergency':
        return {
          bg: 'bg-red-500/10',
          border: 'border-red-500/40',
          badge: 'bg-red-600 text-white',
          text: 'text-red-900',
          title: 'EMERGENCY TRIAGE LEVEL'
        };
      case 'urgent':
        return {
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/40',
          badge: 'bg-amber-600 text-white',
          text: 'text-amber-900',
          title: 'URGENT ATTENTION REQUIRED'
        };
      case 'moderate':
        return {
          bg: 'bg-yellow-500/10',
          border: 'border-yellow-500/40',
          badge: 'bg-yellow-600 text-white',
          text: 'text-yellow-900',
          title: 'MODERATE SYMPTOM BURDEN'
        };
      default:
        return {
          bg: 'bg-emerald-500/10',
          border: 'border-emerald-500/40',
          badge: 'bg-emerald-600 text-white',
          text: 'text-emerald-900',
          title: 'ROUTINE CONSERVATIVE CARE'
        };
    }
  };

  const handleExportMarkdown = () => {
    if (!result) return;
    const content = `# AROGYA Multi-Agent Consultation Report
Date: ${new Date(result.timestamp).toLocaleString()}
User: ${currentProfile.name} (Age: ${currentProfile.age}, Diet: ${currentProfile.dietaryPreference})
Query: ${result.query}
Triage Level: ${result.triageLevel.toUpperCase()} (Severity: ${result.severityRating}/10, Duration: ${result.duration})

## Executive Summary
${result.executiveSummary}

## 1. Symptom Agent
${result.agentResults.symptom.fullContent}
${result.agentResults.symptom.keyPoints.map(k => `- ${k}`).join('\n')}

## 2. Lifestyle Agent
${result.agentResults.lifestyle.fullContent}
${result.agentResults.lifestyle.keyPoints.map(k => `- ${k}`).join('\n')}

## 3. Diet Agent
${result.agentResults.diet.fullContent}
${result.agentResults.diet.keyPoints.map(k => `- ${k}`).join('\n')}

## 4. Fitness Agent
${result.agentResults.fitness.fullContent}
${result.agentResults.fitness.keyPoints.map(k => `- ${k}`).join('\n')}

## 24-Hour Immediate Action Plan
${result.synthesis.immediateActions.map(a => `- [ ] ${a}`).join('\n')}

## 7-Day Plan
${result.synthesis.sevenDayPlan.map(p => `- ${p}`).join('\n')}

*Disclaimer: ${result.synthesis.disclaimer}*
`;
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Arogya-Consultation-${result.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Consultation Banner */}
      <div className="bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
            <HeartPulse className="w-3.5 h-3.5" />
            <span>Multi-Agent AI Consultation Engine</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Comprehensive Clinical Wellness Guidance
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Enter your symptoms or wellness questions below. Arogya coordinates 4 specialized AI agents 
            (Symptom, Lifestyle, Diet, and Fitness) sharing a cumulative memory layer to synthesize safe, personalized care.
          </p>

          {/* Active Profile Snapshot Pill */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400">Consulting for:</span>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-emerald-300 font-medium">
              <User className="w-3.5 h-3.5" />
              <span>{currentProfile.name}</span>
              <span className="text-slate-400">•</span>
              <span className="capitalize">{currentProfile.age}y</span>
              <span className="text-slate-400">•</span>
              <span className="capitalize">{currentProfile.dietaryPreference}</span>
              {currentProfile.allergies.length > 0 && (
                <>
                  <span className="text-slate-400">•</span>
                  <span className="text-red-300">Allergic: {currentProfile.allergies.join(', ')}</span>
                </>
              )}
            </div>
            <button
              onClick={onNavigateToProfile}
              className="text-xs text-slate-300 hover:text-white underline underline-offset-2 ml-1"
            >
              Change profile
            </button>
          </div>
        </div>
      </div>

      {/* Consultation Input Console */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        
        {/* Quick Symptom Chips */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Quick Symptom Starters
          </label>
          <div className="flex flex-wrap gap-2">
            {quickSymptoms.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleQuickSymptom(item)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 transition-all text-left"
              >
                + {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleStartConsultation} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Describe your symptoms, discomfort, or health concern:
            </label>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. I have a tight, dull ache across my temples and back of neck that started 2 days ago after long laptop work. Also feeling bloated after dinner..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 resize-none shadow-2xs"
              required
            />
          </div>

          {/* Metadata Controls: Severity & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
            
            {/* Severity Rating Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700">Pain or Discomfort Intensity:</span>
                <span className={`px-2 py-0.5 rounded font-bold text-xs ${
                  severityRating <= 3 ? 'bg-emerald-100 text-emerald-800' :
                  severityRating <= 6 ? 'bg-yellow-100 text-yellow-800' :
                  severityRating <= 8 ? 'bg-amber-100 text-amber-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {severityRating}/10 ({severityRating <= 3 ? 'Mild' : severityRating <= 6 ? 'Moderate' : severityRating <= 8 ? 'Severe' : 'Emergency'})
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={severityRating}
                onChange={(e) => setSeverityRating(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>1 (Minimal)</span>
                <span>5 (Moderate)</span>
                <span>10 (Severe/Debilitating)</span>
              </div>
            </div>

            {/* Duration Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Symptom Duration:
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['< 24 Hours', '1-3 Days', '1-2 Weeks', 'Over a Month'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDuration(d)}
                    className={`py-2 px-1 text-center rounded-lg text-xs font-medium border transition-all ${
                      duration === d
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Submit Button */}
          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="w-full sm:w-auto px-8 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white shadow-lg shadow-emerald-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>{loading ? 'Orchestrating Agents...' : 'Run Multi-Agent Consultation'}</span>
            </button>
          </div>
        </form>

      </div>

      {/* Live Pipeline Execution Card (during loading) */}
      {loading && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 text-white space-y-6 shadow-2xl animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <Sparkles className="w-5 h-5 animate-spin" />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-100 flex items-center space-x-2">
                  <span>Sequential Multi-Agent Orchestration</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                    Step {completedSteps.length + 1} of 5
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  Shared memory context passing from Symptom → Lifestyle → Diet → Fitness → Orchestrator
                </p>
              </div>
            </div>
            
            {/* Stage Badge */}
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs text-cyan-300 font-bold px-3 py-1 rounded-lg bg-cyan-950/80 border border-cyan-800/80 flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>ACTIVE: {activeStep.toUpperCase()} AGENT</span>
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>Pipeline Synchronization</span>
              <span className="text-emerald-400 font-semibold">{Math.min(100, Math.max(15, (completedSteps.length + 0.5) * 20))}%</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.max(15, (completedSteps.length + 0.5) * 20))}%` }}
              />
            </div>
          </div>

          {/* 5 Stages Pipeline Status Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
            {[
              { id: 'symptom', label: '1. Symptom Agent', icon: Activity },
              { id: 'lifestyle', label: '2. Lifestyle Agent', icon: Moon },
              { id: 'diet', label: '3. Diet Agent', icon: Utensils },
              { id: 'fitness', label: '4. Fitness Agent', icon: Dumbbell },
              { id: 'orchestrator', label: '5. Master Orchestrator', icon: Layers }
            ].map((st, i) => {
              const Icon = st.icon;
              const isCurrent = activeStep === st.id;
              const isCompleted = completedSteps.includes(st.id);

              return (
                <div 
                  key={st.id}
                  className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between space-y-2 ${
                    isCompleted
                      ? 'border-emerald-500/60 bg-emerald-950/30 text-emerald-200'
                      : isCurrent 
                        ? 'border-cyan-400 bg-cyan-950/50 text-cyan-200 ring-2 ring-cyan-400/30 shadow-lg' 
                        : 'border-slate-800 bg-slate-950/40 text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon className={`w-4 h-4 ${isCurrent ? 'animate-bounce text-cyan-400' : isCompleted ? 'text-emerald-400' : 'text-slate-500'}`} />
                    {isCompleted ? (
                      <span className="text-[10px] font-bold text-emerald-400 flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>DONE</span>
                      </span>
                    ) : isCurrent ? (
                      <span className="text-[10px] font-bold text-cyan-300 font-mono animate-pulse">
                        RUNNING
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-600 font-mono">
                        QUEUED
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="font-semibold text-xs leading-tight block">{st.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Agent Thought Log */}
          <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 font-mono flex items-start space-x-2.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping mt-1.5 shrink-0" />
            <div className="space-y-0.5">
              <span className="text-[11px] text-cyan-400 font-bold block uppercase tracking-wider">
                Agent Memory Bus Stream:
              </span>
              <p className="text-slate-300 text-xs leading-relaxed">{stepThought || 'Passing memory context...'}</p>
            </div>
          </div>
        </div>
      )}

      {/* Consultation Results Blueprint */}
      {result && !loading && (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Triage Banner */}
          {(() => {
            const theme = getTriageTheme(result.triageLevel);
            return (
              <div className={`rounded-2xl border p-6 sm:p-8 ${theme.bg} ${theme.border} space-y-3`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center space-x-3">
                    <span className={`text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full ${theme.badge}`}>
                      {theme.title}
                    </span>
                    <span className="text-xs text-slate-600 font-semibold">
                      Evaluation for "{result.query}"
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">
                    ID: {result.id}
                  </span>
                </div>

                {result.redFlags.length > 0 && (
                  <div className="p-3 bg-red-100/90 border border-red-300 rounded-xl text-red-900 text-xs font-semibold flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>Red Flag Warning: {result.redFlags.join(' | ')}</span>
                  </div>
                )}

                <p className="text-sm text-slate-800 leading-relaxed font-medium">
                  {result.executiveSummary}
                </p>
              </div>
            );
          })()}

          {/* 4 Agent Output Panels */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-bold text-base text-slate-900 flex items-center space-x-2">
                <Layers className="w-5 h-5 text-emerald-600" />
                <span>Specialized Multi-Agent Breakdown</span>
              </h3>
              <div className="text-xs text-slate-500 font-medium">
                4 Clinical Agents Synthesized
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* 1. Symptom Agent */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 hover:border-emerald-300 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">1. Symptom & Triage Agent</h4>
                      <p className="text-[11px] text-slate-500">Clinical Evaluation & Differential</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {result.triageLevel}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl">
                  {result.agentResults.symptom.fullContent}
                </p>
                <div className="space-y-1.5 pt-1">
                  <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Key Deductions:</h5>
                  <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                    {result.agentResults.symptom.keyPoints.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 2. Lifestyle Agent */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 hover:border-teal-300 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                      <Moon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">2. Lifestyle & Circadian Agent</h4>
                      <p className="text-[11px] text-slate-500">Sleep, Stress & Ergonomics</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                    Circadian
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl">
                  {result.agentResults.lifestyle.fullContent}
                </p>
                <div className="space-y-1.5 pt-1">
                  <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Key Deductions:</h5>
                  <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                    {result.agentResults.lifestyle.keyPoints.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 3. Diet Agent */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 hover:border-cyan-300 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center font-bold">
                      <Utensils className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">3. Diet & Clinical Nutrition Agent</h4>
                      <p className="text-[11px] text-slate-500">Anti-Inflammatory & Gut Balance</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200">
                    {currentProfile.dietaryPreference}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl">
                  {result.agentResults.diet.fullContent}
                </p>
                <div className="space-y-1.5 pt-1">
                  <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Key Deductions:</h5>
                  <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                    {result.agentResults.diet.keyPoints.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 4. Fitness Agent */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 hover:border-indigo-300 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                      <Dumbbell className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">4. Fitness & Movement Agent</h4>
                      <p className="text-[11px] text-slate-500">Movement Therapy & Safety</p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                    Rehab
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl">
                  {result.agentResults.fitness.fullContent}
                </p>
                <div className="space-y-1.5 pt-1">
                  <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Key Deductions & Contraindications:</h5>
                  <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                    {result.agentResults.fitness.keyPoints.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>

          {/* Action Blueprint: 24-Hour Checklist & 7-Day Plan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* 24-Hour Immediate Action Plan */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-emerald-600" />
                  <h4 className="font-bold text-sm text-slate-900">
                    Next 24-Hour Immediate Action Plan
                  </h4>
                </div>
                <span className="text-[11px] text-slate-400">Interactive Checklist</span>
              </div>

              <div className="space-y-2.5">
                {result.synthesis.immediateActions.map((action, idx) => {
                  const isChecked = !!completedActions[idx];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleActionItem(idx)}
                      className={`p-3 rounded-xl border flex items-start space-x-3 cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-emerald-50/70 border-emerald-300 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}}
                        className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                      />
                      <span className={`text-xs leading-snug ${isChecked ? 'line-through opacity-80' : ''}`}>
                        {action}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 7-Day Cumulative Roadmap & Physician Criteria */}
            <div className="space-y-6">
              
              {/* 7-Day Plan */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
                <h4 className="font-bold text-sm text-slate-900 border-b border-slate-100 pb-3">
                  📅 7-Day Cumulative Recovery Road
                </h4>
                <div className="space-y-2">
                  {result.synthesis.sevenDayPlan.map((plan, i) => (
                    <div key={i} className="text-xs text-slate-700 flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      <span>{plan}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* When to see doctor */}
              <div className="bg-amber-50/70 rounded-2xl border border-amber-200 p-6 shadow-xs space-y-2">
                <div className="flex items-center space-x-2 text-amber-900 font-bold text-xs uppercase tracking-wide">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>When to Seek In-Person Medical Care:</span>
                </div>
                <ul className="text-xs text-amber-950 space-y-1 pl-4 list-disc">
                  {result.synthesis.whenToSeeDoctor.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

          {/* Context-Aware YouTube Health Video Recommendations */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Play className="w-5 h-5 text-red-600 fill-red-600" />
                <h3 className="font-bold text-base text-slate-900">
                  Recommended Educational Health Videos
                </h3>
              </div>
              <span className="text-xs text-slate-500">
                YouTube Data API Integration
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {result.recommendedVideos.map(video => (
                <div
                  key={video.id}
                  onClick={() => onOpenVideoModal(video)}
                  className="group rounded-xl border border-slate-200 overflow-hidden hover:border-red-300 hover:shadow-md transition-all cursor-pointer bg-slate-50 flex flex-col justify-between"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-200">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      </div>
                    </div>
                    <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded">
                      {video.duration}
                    </span>
                  </div>

                  <div className="p-3.5 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                      {video.category}
                    </span>
                    <h4 className="font-bold text-xs text-slate-900 line-clamp-2 group-hover:text-red-700 transition-colors">
                      {video.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 truncate">
                      {video.channelTitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Bar & Disclaimer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleExportMarkdown}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Export Report (MD)</span>
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>Print / PDF</span>
              </button>
            </div>

            <button
              onClick={() => {
                setResult(null);
                setQuery('');
              }}
              className="flex items-center space-x-1.5 px-5 py-2 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors self-start sm:self-auto"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Consultation</span>
            </button>
          </div>

          {/* Legal Clinical Disclaimer */}
          <div className="p-4 rounded-xl bg-slate-100 text-xs text-slate-500 leading-relaxed border border-slate-200">
            <strong>Medical Disclaimer:</strong> {result.synthesis.disclaimer}
          </div>

        </div>
      )}

    </div>
  );
};
