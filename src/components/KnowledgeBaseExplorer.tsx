import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Search, 
  ShieldCheck, 
  AlertTriangle, 
  ChevronRight, 
  X, 
  CheckCircle2, 
  Utensils, 
  Activity, 
  Moon 
} from 'lucide-react';
import { KNOWLEDGE_BASE } from '../data/knowledgeBase';
import { KnowledgeArticle } from '../types';

export const KnowledgeBaseExplorer: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeArticle | null>(null);

  const categories = ['All', 'Neurological', 'Digestive', 'Musculoskeletal', 'Mental & Sleep', 'Metabolic', 'Respiratory'];

  const filteredArticles = useMemo(() => {
    return KNOWLEDGE_BASE.filter(article => {
      const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
      const q = searchTerm.toLowerCase();
      const matchesSearch = !searchTerm || 
        article.title.toLowerCase().includes(q) ||
        article.overview.toLowerCase().includes(q) ||
        article.symptoms.some(s => s.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 text-xs font-semibold mb-2">
            <BookOpen className="w-3.5 h-3.5 text-cyan-600" />
            <span>RAG Clinical Knowledge Store</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Curated Health & Wellness Knowledge Bank
          </h1>
          <p className="text-slate-500 text-sm mt-1 max-w-2xl">
            Evidence-based clinical guidelines, lifestyle protocols, and contraindication registries 
            retrieved dynamically by Arogya's agents during patient consultations.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search symptoms, conditions, herbs..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 shadow-xs"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')} 
              className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-emerald-600 text-white shadow-xs font-semibold'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredArticles.map(article => (
          <div
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="group bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 p-6 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                  {article.category}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {article.evidenceLevel.split(' ')[0]}
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 group-hover:text-emerald-700 transition-colors">
                {article.title}
              </h3>

              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                {article.overview}
              </p>

              {/* Symptom Tags */}
              <div className="flex flex-wrap gap-1 pt-1">
                {article.symptoms.slice(0, 3).map((sym, i) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                    {sym}
                  </span>
                ))}
                {article.symptoms.length > 3 && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-400">
                    +{article.symptoms.length - 3} more
                  </span>
                )}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-600 group-hover:text-emerald-700">
              <span>View Evidence Protocol</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-600 font-medium text-sm">No knowledge articles matched your search.</p>
          <button 
            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
            className="mt-2 text-xs text-emerald-600 font-semibold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Full Article Modal / Drawer */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div 
            className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center space-x-2 mb-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                    {selectedArticle.category}
                  </span>
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md">
                    {selectedArticle.evidenceLevel}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {selectedArticle.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Overview */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Clinical Overview</h4>
              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                {selectedArticle.overview}
              </p>
            </div>

            {/* Symptoms */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Characteristic Symptoms</h4>
              <div className="flex flex-wrap gap-2">
                {selectedArticle.symptoms.map((s, i) => (
                  <span key={i} className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
                    • {s}
                  </span>
                ))}
              </div>
            </div>

            {/* 3 Pillars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              
              {/* Lifestyle */}
              <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200/60 space-y-2">
                <div className="flex items-center space-x-1.5 text-teal-800 font-bold text-xs uppercase tracking-wide">
                  <Moon className="w-4 h-4 text-teal-600" />
                  <span>Lifestyle & Sleep</span>
                </div>
                <ul className="text-xs text-slate-700 space-y-1.5 pl-3 list-disc">
                  {selectedArticle.lifestyleGuidance.map((item, i) => (
                    <li key={i} className="leading-snug">{item}</li>
                  ))}
                </ul>
              </div>

              {/* Diet */}
              <div className="p-4 rounded-xl bg-cyan-50/60 border border-cyan-200/60 space-y-2">
                <div className="flex items-center space-x-1.5 text-cyan-800 font-bold text-xs uppercase tracking-wide">
                  <Utensils className="w-4 h-4 text-cyan-600" />
                  <span>Nutrition & Diet</span>
                </div>
                <ul className="text-xs text-slate-700 space-y-1.5 pl-3 list-disc">
                  {selectedArticle.dietaryGuidance.map((item, i) => (
                    <li key={i} className="leading-snug">{item}</li>
                  ))}
                </ul>
              </div>

              {/* Movement */}
              <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200/60 space-y-2">
                <div className="flex items-center space-x-1.5 text-indigo-800 font-bold text-xs uppercase tracking-wide">
                  <Activity className="w-4 h-4 text-indigo-600" />
                  <span>Movement & PT</span>
                </div>
                <ul className="text-xs text-slate-700 space-y-1.5 pl-3 list-disc">
                  {selectedArticle.movementGuidance.map((item, i) => (
                    <li key={i} className="leading-snug">{item}</li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Red Flags Callout */}
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-2">
              <div className="flex items-center space-x-1.5 text-red-800 font-bold text-xs uppercase tracking-wide">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span>Clinical Red Flags (Seek Prompt Physician Evaluation)</span>
              </div>
              <ul className="text-xs text-red-900 space-y-1 pl-3 list-disc">
                {selectedArticle.redFlags.map((flag, i) => (
                  <li key={i} className="leading-snug">{flag}</li>
                ))}
              </ul>
            </div>

            {/* Close Button */}
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2 rounded-xl text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
              >
                Close Article
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
