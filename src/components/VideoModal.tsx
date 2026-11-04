import React from 'react';
import { X, ExternalLink, Play } from 'lucide-react';
import { YouTubeVideo } from '../types';

interface VideoModalProps {
  video: YouTubeVideo | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  if (!video) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-800/80 border-b border-slate-700">
          <div className="flex items-center space-x-2 text-white">
            <Play className="w-5 h-5 text-red-500 fill-red-500" />
            <h3 className="font-semibold text-base sm:text-lg truncate max-w-xl">
              {video.title}
            </h3>
          </div>
          <div className="flex items-center space-x-3">
            <a
              href={`https://www.youtube.com/watch?v=${video.embedId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-300 hover:text-white flex items-center space-x-1 px-2.5 py-1 rounded bg-slate-700/60 hover:bg-slate-700 transition-colors"
            >
              <span>Watch on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.embedId}?autoplay=1&rel=0`}
            title={video.title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Footer info */}
        <div className="px-6 py-4 bg-slate-800/90 text-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <p className="text-slate-300 text-xs sm:text-sm">
              Channel: <span className="text-white font-medium">{video.channelTitle}</span>
            </p>
          </div>
          <div className="flex items-center space-x-3 text-xs text-slate-400">
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              {video.category}
            </span>
            <span>Duration: {video.duration}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
