import React from 'react';
import { 
  HeartPulse, 
  Brain, 
  BookOpen, 
  History, 
  User, 
  Rocket, 
  ShieldCheck, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  activeTab: 'consultation' | 'pipeline' | 'knowledge' | 'history' | 'profile';
  setActiveTab: (tab: 'consultation' | 'pipeline' | 'knowledge' | 'history' | 'profile') => void;
  currentProfile: UserProfile;
  profiles: UserProfile[];
  onSelectProfile: (profile: UserProfile) => void;
  onOpenDeploymentGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentProfile,
  profiles,
  onSelectProfile,
  onOpenDeploymentGuide
}) => {
  const [profileDropdownOpen, setProfileDropdownOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('consultation')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20">
              <HeartPulse className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-emerald-800 via-teal-700 to-cyan-800 bg-clip-text text-transparent">
                  AROGYA
                </span>
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Multi-Agent AI
                </span>
              </div>
              <p className="text-[11px] text-slate-500 -mt-0.5 hidden sm:block">
                Clinical Wellness Orchestration Framework
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <button
              onClick={() => setActiveTab('consultation')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'consultation'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Consultation</span>
            </button>

            <button
              onClick={() => setActiveTab('pipeline')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'pipeline'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Brain className="w-4 h-4 text-teal-600" />
              <span>Agent Pipeline</span>
              <span className="text-[10px] bg-teal-100 text-teal-800 px-1.5 py-0.2 rounded font-mono font-bold">4+1</span>
            </button>

            <button
              onClick={() => setActiveTab('knowledge')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'knowledge'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-4 h-4 text-cyan-600" />
              <span>RAG Knowledge</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'history'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <History className="w-4 h-4 text-indigo-600" />
              <span>History</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'profile'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <User className="w-4 h-4 text-slate-600" />
              <span>Profile</span>
            </button>
          </nav>

          {/* Right Actions: Deployment Guide & Active Profile Dropdown */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Deploy Guide Button */}
            <button
              onClick={onOpenDeploymentGuide}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-sm hover:shadow transition-all"
              title="Deployment & Pre-Deployment Guide"
            >
              <Rocket className="w-4 h-4" />
              <span>Deploy Guide</span>
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center space-x-2 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
              >
                <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center border border-emerald-300">
                  {currentProfile.name.charAt(0)}
                </div>
                <div className="hidden lg:block">
                  <div className="text-xs font-semibold text-slate-800 leading-tight">
                    {currentProfile.name.split(' ')[0]}
                  </div>
                  <div className="text-[10px] text-slate-500 capitalize">
                    {currentProfile.dietaryPreference}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  onClick={() => setProfileDropdownOpen(false)}
                >
                  <div className="px-3 py-1.5 border-b border-slate-100 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Select Active Health Profile
                  </div>
                  {profiles.map(p => (
                    <button
                      key={p.id}
                      onClick={() => onSelectProfile(p)}
                      className={`w-full px-3 py-2 text-left flex items-center space-x-3 hover:bg-slate-50 transition-colors ${
                        p.id === currentProfile.id ? 'bg-emerald-50/70 border-l-3 border-emerald-600' : ''
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                        {p.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-800 truncate">{p.name}</p>
                        <p className="text-[11px] text-slate-500 truncate capitalize">
                          {p.age} yrs • {p.activityLevel} • {p.dietaryPreference}
                        </p>
                      </div>
                    </button>
                  ))}
                  <div className="border-t border-slate-100 mt-1 pt-1 px-2">
                    <button
                      onClick={() => setActiveTab('profile')}
                      className="w-full text-center py-1.5 text-xs text-emerald-700 font-semibold hover:bg-emerald-50 rounded-md transition-colors"
                    >
                      Edit Active Profile Details →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden flex items-center justify-around py-2 border-t border-slate-100 text-xs">
          <button
            onClick={() => setActiveTab('consultation')}
            className={`py-1 px-2 rounded font-medium ${
              activeTab === 'consultation' ? 'text-emerald-700 font-bold' : 'text-slate-600'
            }`}
          >
            Consultation
          </button>
          <button
            onClick={() => setActiveTab('pipeline')}
            className={`py-1 px-2 rounded font-medium ${
              activeTab === 'pipeline' ? 'text-emerald-700 font-bold' : 'text-slate-600'
            }`}
          >
            Agents
          </button>
          <button
            onClick={() => setActiveTab('knowledge')}
            className={`py-1 px-2 rounded font-medium ${
              activeTab === 'knowledge' ? 'text-emerald-700 font-bold' : 'text-slate-600'
            }`}
          >
            Knowledge
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-1 px-2 rounded font-medium ${
              activeTab === 'history' ? 'text-emerald-700 font-bold' : 'text-slate-600'
            }`}
          >
            History
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-1 px-2 rounded font-medium ${
              activeTab === 'profile' ? 'text-emerald-700 font-bold' : 'text-slate-600'
            }`}
          >
            Profile
          </button>
        </div>

      </div>
    </header>
  );
};
