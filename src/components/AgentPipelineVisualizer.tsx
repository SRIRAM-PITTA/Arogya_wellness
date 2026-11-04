import React, { useState } from 'react';
import { 
  Brain, 
  Activity, 
  Moon, 
  Utensils, 
  Dumbbell, 
  Layers, 
  Database, 
  ArrowRight, 
  ArrowDown, 
  CheckCircle2, 
  ShieldAlert, 
  Sparkles,
  Info
} from 'lucide-react';
import { AgentRole } from '../types';

export const AgentPipelineVisualizer: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<AgentRole>('symptom');

  const agentsInfo = {
    symptom: {
      role: 'symptom' as AgentRole,
      title: 'Symptom Analysis Agent',
      badge: 'Step 1 of 4',
      icon: Activity,
      color: 'emerald',
      inputSources: ['User Query', 'Duration', 'Severity Rating', 'RAG Medical Knowledge Base'],
      outputKeys: ['symptom_context', 'triage_level', 'red_flags'],
      promptDirective: `You are the Arogya Symptom Analysis Agent. Evaluate primary patient complaints against clinical indicators.
Determine:
1. Chronicity (acute vs subacute vs chronic)
2. Differential indicators
3. Triage severity (routine, mild, moderate, urgent, emergency)
4. Red flag alerts requiring prompt medical intervention
Write findings to the shared memory layer as 'symptom_context'.`,
      sampleMemoryPayload: {
        triage_level: 'moderate',
        primary_complaint: 'Tension headache radiating from suboccipital cervical spine',
        chronicity: '3-4 days',
        red_flags_present: false,
        differential_focus: 'Cervicogenic tension vs posture-related myofascial strain'
      }
    },
    lifestyle: {
      role: 'lifestyle' as AgentRole,
      title: 'Lifestyle & Circadian Agent',
      badge: 'Step 2 of 4',
      icon: Moon,
      color: 'teal',
      inputSources: ['Shared Memory (symptom_context)', 'User Health Profile (Activity Level, Age, Sleep)'],
      outputKeys: ['lifestyle_context', 'circadian_protocol', 'ergonomic_interventions'],
      promptDirective: `You are the Arogya Lifestyle & Circadian Agent.
READ PRIOR CONTEXT: Access 'symptom_context' from shared memory.
Formulate:
1. Sleep architecture protocols (melatonin anchoring, temperature, light)
2. Stress modulation (vagus nerve, autonomic down-regulation)
3. Hydration & electrolyte schedules
4. Workstation ergonomic resets adapted to patient's daily activity level
Write findings to shared memory as 'lifestyle_context'.`,
      sampleMemoryPayload: {
        circadian_anchor: '10-15m morning direct sunlight before 9 AM',
        autonomic_protocol: 'Physiological sigh 5 mins before bed',
        workstation_reset: '45-minute microbreak intervals with cervical decompression',
        sleep_hygiene: 'Maintain bedroom at 18-20°C and implement digital curfew 90m before bed'
      }
    },
    diet: {
      role: 'diet' as AgentRole,
      title: 'Diet & Nutrition Agent',
      badge: 'Step 3 of 4',
      icon: Utensils,
      color: 'cyan',
      inputSources: ['Shared Memory (symptom_context + lifestyle_context)', 'User Allergies & Dietary Preference'],
      outputKeys: ['diet_context', 'anti_inflammatory_foods', 'elimination_targets'],
      promptDirective: `You are the Arogya Diet & Clinical Nutrition Agent.
READ PRIOR CONTEXT: Access 'symptom_context' and 'lifestyle_context' from shared memory.
HONOR CONSTRAINTS: Check user allergies (e.g. peanuts, dairy) and dietary preferences (e.g. vegetarian, vegan).
Formulate:
1. Anti-inflammatory whole-food staples
2. Pro-inflammatory foods to eliminate
3. Meal timing (e.g. 3-hour fast before sleep)
4. Therapeutic hydration & herbal teas
Write findings to shared memory as 'diet_context'.`,
      sampleMemoryPayload: {
        nutritional_style: 'Vegetarian Anti-inflammatory',
        targeted_micronutrients: 'Magnesium-rich pumpkin seeds, turmeric with piperine, dark leafy greens',
        avoid_triggers: 'Aged cheeses, excessive caffeine rebound, cured preservatives',
        meal_timing: 'Last meal finished 3h prior to sleep'
      }
    },
    fitness: {
      role: 'fitness' as AgentRole,
      title: 'Fitness & Movement Agent',
      badge: 'Step 4 of 4',
      icon: Dumbbell,
      color: 'indigo',
      inputSources: ['Shared Memory (symptom + lifestyle + diet)', 'User Physical Mobility & Chronic Conditions'],
      outputKeys: ['fitness_context', 'prescribed_movements', 'strict_contraindications'],
      promptDirective: `You are the Arogya Fitness & Restorative Movement Agent.
READ PRIOR CONTEXT: Read all previous contexts from shared memory.
Formulate:
1. Restorative and therapeutic movement protocols
2. Graded motor control and postural stabilization
3. STRICT CONTRAINDICATIONS: Highlight exercises or postures that could worsen the patient's symptoms
Write findings to shared memory as 'fitness_context'.`,
      sampleMemoryPayload: {
        prescribed_drills: ['Chin tuck cervical glides', 'Cat-cow spine flossing', 'Conversational 20m walking'],
        restorative_pose: 'Legs-up-the-wall (Viparita Karani) for 8 minutes',
        contraindications: ['No heavy overhead barbell pressing', 'No ballistic neck stretching', 'No high-impact plyometrics']
      }
    },
    orchestrator: {
      role: 'orchestrator' as AgentRole,
      title: 'Orchestrator & Synthesizer',
      badge: 'Final Synthesis',
      icon: Layers,
      color: 'violet',
      inputSources: ['Complete Shared Memory Buffer', 'RAG Retrieval Citations', 'YouTube Content Matcher'],
      outputKeys: ['executive_summary', '24h_action_plan', '7_day_roadmap', 'physician_triggers', 'disclaimer'],
      promptDirective: `You are the Arogya Master Orchestrator.
Review the cumulative memory written by Symptom, Lifestyle, Diet, and Fitness agents.
Synthesize into a patient-facing, beautifully structured consultation report:
- Triage Banner & Red Flag Audit
- Executive Health Summary
- 24-Hour Immediate Action Checklist
- 7-Day Cumulative Recovery Plan
- Specific criteria for when to seek immediate emergency or physician care
- Educational Medical Disclaimer`,
      sampleMemoryPayload: {
        actionable_steps: 4,
        triage_status: 'Moderate (Non-Emergency)',
        recovery_phase: 'Days 1-2 calming, Days 3-4 mobility, Days 5-7 baseline return',
        compliance_safety: 'Full educational disclaimer attached'
      }
    }
  };

  const current = agentsInfo[selectedAgent];
  const IconComponent = current.icon;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
            <Brain className="w-3.5 h-3.5" />
            <span>LangChain Multi-Agent Sequential Architecture</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            How AROGYA Orchestrates Specialized AI Agents
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Unlike generic single-prompt chatbots, Arogya deploys a pipeline of 4 specialized clinical agents 
            that communicate through a <strong>shared memory layer</strong>. Each agent reviews all prior agent deductions 
            before generating its recommendations, eliminating contradictions and ensuring holistic health guidance.
          </p>
        </div>
      </div>

      {/* Interactive Pipeline Diagram */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Layers className="w-5 h-5 text-emerald-600" />
              <span>Multi-Agent Flow Diagram</span>
            </h2>
            <p className="text-xs text-slate-500">
              Click any agent node below to inspect its inputs, system directive, and memory payload.
            </p>
          </div>
          <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 self-start sm:self-auto">
            Sequential State Machine
          </span>
        </div>

        {/* Nodes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 lg:gap-4 items-center">
          
          {/* Agent 1 */}
          <button
            onClick={() => setSelectedAgent('symptom')}
            className={`p-4 rounded-xl text-left border-2 transition-all relative ${
              selectedAgent === 'symptom'
                ? 'border-emerald-600 bg-emerald-50/70 shadow-md ring-2 ring-emerald-600/20'
                : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                Step 1
              </span>
              <Activity className="w-4 h-4 text-emerald-600" />
            </div>
            <h3 className="font-bold text-sm text-slate-800 mb-1">Symptom Agent</h3>
            <p className="text-[11px] text-slate-500 leading-snug">
              Clinical triage & red flag detection
            </p>
          </button>

          {/* Arrow */}
          <div className="hidden md:flex justify-center text-slate-300">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Agent 2 */}
          <button
            onClick={() => setSelectedAgent('lifestyle')}
            className={`p-4 rounded-xl text-left border-2 transition-all relative ${
              selectedAgent === 'lifestyle'
                ? 'border-teal-600 bg-teal-50/70 shadow-md ring-2 ring-teal-600/20'
                : 'border-slate-200 bg-white hover:border-teal-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-teal-100 text-teal-800">
                Step 2
              </span>
              <Moon className="w-4 h-4 text-teal-600" />
            </div>
            <h3 className="font-bold text-sm text-slate-800 mb-1">Lifestyle Agent</h3>
            <p className="text-[11px] text-slate-500 leading-snug">
              Sleep, stress & ergonomic hygiene
            </p>
          </button>

          {/* Arrow */}
          <div className="hidden md:flex justify-center text-slate-300">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Agent 3 */}
          <button
            onClick={() => setSelectedAgent('diet')}
            className={`p-4 rounded-xl text-left border-2 transition-all relative ${
              selectedAgent === 'diet'
                ? 'border-cyan-600 bg-cyan-50/70 shadow-md ring-2 ring-cyan-600/20'
                : 'border-slate-200 bg-white hover:border-cyan-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-100 text-cyan-800">
                Step 3
              </span>
              <Utensils className="w-4 h-4 text-cyan-600" />
            </div>
            <h3 className="font-bold text-sm text-slate-800 mb-1">Diet Agent</h3>
            <p className="text-[11px] text-slate-500 leading-snug">
              Anti-inflammatory nutrition & gut
            </p>
          </button>

          {/* Row 2 in mobile, continuation */}
          <div className="md:hidden flex justify-center text-slate-300 py-1">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* Agent 4 */}
          <button
            onClick={() => setSelectedAgent('fitness')}
            className={`p-4 rounded-xl text-left border-2 transition-all relative md:col-start-2 ${
              selectedAgent === 'fitness'
                ? 'border-indigo-600 bg-indigo-50/70 shadow-md ring-2 ring-indigo-600/20'
                : 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                Step 4
              </span>
              <Dumbbell className="w-4 h-4 text-indigo-600" />
            </div>
            <h3 className="font-bold text-sm text-slate-800 mb-1">Fitness Agent</h3>
            <p className="text-[11px] text-slate-500 leading-snug">
              Movement therapy & contraindications
            </p>
          </button>

          {/* Arrow */}
          <div className="hidden md:flex justify-center text-slate-300">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Orchestrator */}
          <button
            onClick={() => setSelectedAgent('orchestrator')}
            className={`p-4 rounded-xl text-left border-2 transition-all relative md:col-span-2 ${
              selectedAgent === 'orchestrator'
                ? 'border-violet-600 bg-violet-50/70 shadow-md ring-2 ring-violet-600/20'
                : 'border-slate-200 bg-white hover:border-violet-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-violet-100 text-violet-800">
                Synthesis
              </span>
              <Layers className="w-4 h-4 text-violet-600" />
            </div>
            <h3 className="font-bold text-sm text-slate-800 mb-1">Master Orchestrator</h3>
            <p className="text-[11px] text-slate-500 leading-snug">
              Unifies memory buffer into final 24h & 7d roadmap
            </p>
          </button>

        </div>

        {/* Shared Memory Bus Indicator */}
        <div className="rounded-xl p-3 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2">
            <Database className="w-4 h-4 text-emerald-400" />
            <span className="font-semibold text-slate-200">Shared LangChain Memory Bus:</span>
            <span className="font-mono text-emerald-400 text-[11px]">
              memory_buffer[ symptom → lifestyle → diet → fitness → orchestrator ]
            </span>
          </div>
          <div className="flex items-center space-x-2 text-slate-400 text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Cumulative State Passing Active</span>
          </div>
        </div>

      </div>

      {/* Selected Agent Inspector Drawer */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800">
              <IconComponent className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-lg text-slate-900">{current.title}</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
                  {current.badge}
                </span>
              </div>
              <p className="text-xs text-slate-500">Live Agent Configuration & Memory Schema</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: System Prompt & Input Dependencies */}
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Input Dependencies (Shared Memory Reads)
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {current.inputSources.map((src, i) => (
                  <span 
                    key={i} 
                    className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-medium border border-slate-200"
                  >
                    {src}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                System Directive & Guardrails
              </h4>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
                {current.promptDirective}
              </div>
            </div>
          </div>

          {/* Right: Output Keys & Sample Memory State */}
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Output Keys Written to Memory Buffer
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {current.outputKeys.map((key, i) => (
                  <span 
                    key={i} 
                    className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-mono font-bold border border-emerald-200"
                  >
                    +{key}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Sample Live Memory Payload
              </h4>
              <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 text-xs font-mono text-emerald-400 overflow-x-auto">
                <pre>{JSON.stringify(current.sampleMemoryPayload, null, 2)}</pre>
              </div>
            </div>
          </div>
        </div>

        {/* Clinical Rationale Box */}
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start space-x-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">Why Multi-Agent beats Single-Prompt Chatbots:</p>
            <p className="text-amber-800 leading-relaxed">
              When a single AI tries to analyze symptoms, write meal plans, and prescribe workouts simultaneously, 
              it suffers from context compression and hallucination. Arogya forces strict clinical separation: 
              the Diet Agent cannot make up exercises, and the Fitness Agent is strictly constrained by the Symptom Agent's red flags.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
