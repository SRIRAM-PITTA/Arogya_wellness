import React, { useState } from 'react';
import { 
  History, 
  Trash2, 
  Calendar, 
  Clock, 
  ChevronRight, 
  FileText, 
  Download, 
  Printer, 
  Sparkles, 
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { ConsultationResponse, TriageLevel } from '../types';

interface ConsultationHistoryProps {
  history: ConsultationResponse[];
  onSelectConsultation: (consultation: ConsultationResponse) => void;
  onClearHistory: () => void;
  onDeleteConsultation: (id: string) => void;
}

export const ConsultationHistory: React.FC<ConsultationHistoryProps> = ({
  history,
  onSelectConsultation,
  onClearHistory,
  onDeleteConsultation
}) => {
  const [selectedConsultation, setSelectedConsultation] = useState<ConsultationResponse | null>(null);

  const getTriageColor = (level: TriageLevel) => {
    switch (level) {
      case 'emergency':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'urgent':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'moderate':
        return 'bg-yellow-50 text-yellow-800 border-yellow-200';
      case 'mild':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  const exportAsMarkdown = (c: ConsultationResponse) => {
    const mdContent = `# AROGYA Multi-Agent Health Consultation Report
**Date:** ${new Date(c.timestamp).toLocaleString()}
**Primary Query:** ${c.query}
**Triage Severity:** ${c.triageLevel.toUpperCase()} (Severity Rating: ${c.severityRating}/10, Duration: ${c.duration})

---

## 1. Executive Summary
${c.executiveSummary}

---

## 2. Agent Insights
### 🩺 Symptom Agent
${c.agentResults.symptom.fullContent}
Key Takeaways:
${c.agentResults.symptom.keyPoints.map(k => `- ${k}`).join('\n')}

### 🌙 Lifestyle & Circadian Agent
${c.agentResults.lifestyle.fullContent}
Key Takeaways:
${c.agentResults.lifestyle.keyPoints.map(k => `- ${k}`).join('\n')}

### 🥗 Diet & Clinical Nutrition Agent
${c.agentResults.diet.fullContent}
Key Takeaways:
${c.agentResults.diet.keyPoints.map(k => `- ${k}`).join('\n')}

### 🏃 Fitness & Movement Therapy Agent
${c.agentResults.fitness.fullContent}
Key Takeaways:
${c.agentResults.fitness.keyPoints.map(k => `- ${k}`).join('\n')}

---

## 3. Action Blueprint
### Immediate 24-Hour Checklist:
${c.synthesis.immediateActions.map(a => `- [ ] ${a}`).join('\n')}

### 7-Day Cumulative Recovery Plan:
${c.synthesis.sevenDayPlan.map(p => `- ${p}`).join('\n')}

### When to Seek Emergency Physician Care:
${c.synthesis.whenToSeeDoctor.map(d => `! ${d}`).join('\n')}

---
*Disclaimer: ${c.synthesis.disclaimer}*
`;

    const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Arogya-Consultation-${c.id}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-semibold mb-2">
            <History className="w-3.5 h-3.5 text-indigo-600" />
            <span>Consultation Archive & Audit Logs</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Consultation History ({history.length})
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Review past multi-agent consultations, track symptom evolution over time, and export clinical summaries.
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={onClearHistory}
            className="flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-xl transition-colors border border-red-200 self-start sm:self-auto"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
          <History className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No Consultations Saved Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Once you submit a query in the Wellness Consultation tab, the multi-agent outputs will automatically be logged here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* History List */}
          <div className="lg:col-span-1 space-y-3">
            {history.map(item => (
              <div
                key={item.id}
                onClick={() => setSelectedConsultation(item)}
                className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                  selectedConsultation?.id === item.id
                    ? 'border-emerald-600 bg-emerald-50/50 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getTriageColor(item.triageLevel)}`}>
                    {item.triageLevel}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {new Date(item.timestamp).toLocaleDateString()}
                  </span>
                </div>

                <h4 className="font-bold text-sm text-slate-900 line-clamp-2 mb-1">
                  {item.query}
                </h4>

                <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                  {item.executiveSummary}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <span className="text-slate-400 font-mono text-[11px]">
                    Severity: {item.severityRating}/10
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteConsultation(item.id);
                      if (selectedConsultation?.id === item.id) setSelectedConsultation(null);
                    }}
                    className="text-slate-400 hover:text-red-500 p-1"
                    title="Delete entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Consultation Detail View */}
          <div className="lg:col-span-2">
            {selectedConsultation ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${getTriageColor(selectedConsultation.triageLevel)}`}>
                        {selectedConsultation.triageLevel} Triage
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(selectedConsultation.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                      "{selectedConsultation.query}"
                    </h3>
                  </div>

                  {/* Export Actions */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => exportAsMarkdown(selectedConsultation)}
                      className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                      title="Download as Markdown"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Markdown</span>
                    </button>
                    <button
                      onClick={handlePrint}
                      className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                      title="Print / Save as PDF"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print</span>
                    </button>
                  </div>
                </div>

                {/* Executive Summary */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Executive Summary</h4>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                    {selectedConsultation.executiveSummary}
                  </p>
                </div>

                {/* 4 Agent Snapshots */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Symptom */}
                  <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/30 space-y-2">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-emerald-800">
                      🩺 Symptom Analysis
                    </h5>
                    <ul className="text-xs text-slate-700 space-y-1 list-disc pl-3">
                      {selectedConsultation.agentResults.symptom.keyPoints.map((k, i) => (
                        <li key={i}>{k}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Lifestyle */}
                  <div className="p-4 rounded-xl border border-teal-100 bg-teal-50/30 space-y-2">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-teal-800">
                      🌙 Lifestyle & Sleep
                    </h5>
                    <ul className="text-xs text-slate-700 space-y-1 list-disc pl-3">
                      {selectedConsultation.agentResults.lifestyle.keyPoints.map((k, i) => (
                        <li key={i}>{k}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Diet */}
                  <div className="p-4 rounded-xl border border-cyan-100 bg-cyan-50/30 space-y-2">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-cyan-800">
                      🥗 Diet & Nutrition
                    </h5>
                    <ul className="text-xs text-slate-700 space-y-1 list-disc pl-3">
                      {selectedConsultation.agentResults.diet.keyPoints.map((k, i) => (
                        <li key={i}>{k}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Fitness */}
                  <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/30 space-y-2">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-indigo-800">
                      🏃 Movement & Safety
                    </h5>
                    <ul className="text-xs text-slate-700 space-y-1 list-disc pl-3">
                      {selectedConsultation.agentResults.fitness.keyPoints.map((k, i) => (
                        <li key={i}>{k}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Immediate Actions */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Immediate Action Checklist
                  </h4>
                  <div className="space-y-1.5">
                    {selectedConsultation.synthesis.immediateActions.map((action, i) => (
                      <div key={i} className="flex items-center space-x-2 text-xs text-slate-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{action}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="p-3 rounded-lg bg-slate-100 text-[11px] text-slate-500 italic">
                  {selectedConsultation.synthesis.disclaimer}
                </div>

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-center text-slate-400">
                <FileText className="w-10 h-10 mb-2 opacity-50" />
                <p className="text-xs">Select a consultation from the left to view complete multi-agent deductions.</p>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
