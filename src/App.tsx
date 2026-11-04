import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { WellnessConsultation } from './components/WellnessConsultation';
import { AgentPipelineVisualizer } from './components/AgentPipelineVisualizer';
import { KnowledgeBaseExplorer } from './components/KnowledgeBaseExplorer';
import { ConsultationHistory } from './components/ConsultationHistory';
import { ProfileManager } from './components/ProfileManager';
import { VideoModal } from './components/VideoModal';
import { DeploymentGuideModal } from './components/DeploymentGuideModal';
import { DEFAULT_PROFILES } from './data/defaultProfiles';
import { UserProfile, ConsultationResponse, YouTubeVideo } from './types';
import { HeartPulse, Github, ExternalLink, ShieldCheck, Rocket } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'consultation' | 'pipeline' | 'knowledge' | 'history' | 'profile'>('consultation');
  
  // Health Profiles
  const [profiles, setProfiles] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('arogya_profiles');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return DEFAULT_PROFILES;
  });

  const [currentProfile, setCurrentProfile] = useState<UserProfile>(() => {
    const savedId = localStorage.getItem('arogya_active_profile_id');
    if (savedId) {
      const match = profiles.find(p => p.id === savedId);
      if (match) return match;
    }
    return profiles[0] || DEFAULT_PROFILES[0];
  });

  // Consultation History
  const [history, setHistory] = useState<ConsultationResponse[]>(() => {
    const saved = localStorage.getItem('arogya_history');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [];
  });

  // Modals
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);
  const [isDeploymentGuideOpen, setIsDeploymentGuideOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('arogya_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('arogya_active_profile_id', currentProfile.id);
  }, [currentProfile]);

  useEffect(() => {
    localStorage.setItem('arogya_history', JSON.stringify(history));
  }, [history]);

  const handleSaveProfile = (updated: UserProfile) => {
    setCurrentProfile(updated);
    setProfiles(prev => {
      const exists = prev.some(p => p.id === updated.id);
      if (exists) {
        return prev.map(p => p.id === updated.id ? updated : p);
      }
      return [...prev, updated];
    });

    // Also inform server endpoint asynchronously
    fetch(`/api/profile/${updated.username}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    }).catch(() => {});
  };

  const handleSaveToHistory = (consultation: ConsultationResponse) => {
    setHistory(prev => [consultation, ...prev.filter(c => c.id !== consultation.id)]);

    // Inform server endpoint asynchronously
    fetch(`/api/history/${currentProfile.username}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(consultation)
    }).catch(() => {});
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(c => c.id !== id));
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear your consultation history?')) {
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900 selection:bg-emerald-500 selection:text-white">
      
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentProfile={currentProfile}
        profiles={profiles}
        onSelectProfile={setCurrentProfile}
        onOpenDeploymentGuide={() => setIsDeploymentGuideOpen(true)}
      />

      {/* Main Tab Routing */}
      <main className="flex-1 pb-16">
        {activeTab === 'consultation' && (
          <WellnessConsultation
            currentProfile={currentProfile}
            onSaveToHistory={handleSaveToHistory}
            onOpenVideoModal={setActiveVideo}
            onNavigateToProfile={() => setActiveTab('profile')}
          />
        )}

        {activeTab === 'pipeline' && (
          <AgentPipelineVisualizer />
        )}

        {activeTab === 'knowledge' && (
          <KnowledgeBaseExplorer />
        )}

        {activeTab === 'history' && (
          <ConsultationHistory
            history={history}
            onSelectConsultation={() => {}}
            onClearHistory={handleClearHistory}
            onDeleteConsultation={handleDeleteHistoryItem}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileManager
            currentProfile={currentProfile}
            onSaveProfile={handleSaveProfile}
            onSelectPreset={setCurrentProfile}
          />
        )}
      </main>

      {/* Video Modal Player */}
      <VideoModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      {/* Production & Deployment Guide Modal */}
      <DeploymentGuideModal
        isOpen={isDeploymentGuideOpen}
        onClose={() => setIsDeploymentGuideOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <HeartPulse className="w-4 h-4 text-emerald-600" />
            <span className="font-bold text-slate-800">AROGYA</span>
            <span>— AI Multi-Agent Health Orchestration</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-[11px] text-slate-600">
              React 19 + Vite
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-[11px] text-slate-600">
              LangChain Multi-Agent
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-[11px] text-slate-600">
              Groq & Gemini Flash
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-100 font-mono text-[11px] text-slate-600">
              YouTube Data API
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsDeploymentGuideOpen(true)}
              className="text-emerald-700 hover:text-emerald-800 font-semibold flex items-center space-x-1"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>Deployment Docs</span>
            </button>
            <span>•</span>
            <a
              href="https://github.com/venkata-arjun/arogya-wellness-assistant"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 flex items-center space-x-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
