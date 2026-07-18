/**
 * AmenitiesModule.tsx — Amenities video playlist overlay
 *
 * Right-aligned glass playlist panel with vertical list of amenity videos.
 * Selected video plays full-screen in the background canvas layer.
 */
'use client';

import { useState } from 'react';
import { Play, Pause } from 'lucide-react';

interface AmenityVideo {
  id: string;
  label: string;
  src: string;
  thumbnail: string;
}

const AMENITY_VIDEOS: AmenityVideo[] = [
  { id: 'gym', label: 'Indoor Gym', src: '/videos/Indoor_Gym.mp4', thumbnail: '/amenities/OpenGym.png' },
  { id: 'kids', label: 'Kids Play Zone', src: '/videos/KidsPlay.mp4', thumbnail: '/amenities/TotletArea.png' },
  { id: 'multipurpose', label: 'Multipurpose Hall', src: '/videos/Multipurpose.mp4', thumbnail: '/amenities/Yoga.png' },
  { id: 'pond', label: 'Pond & Garden', src: '/videos/Pond_2.mp4', thumbnail: '/amenities/pool_view.png' },
  { id: 'tvroom', label: 'TV Lounge', src: '/videos/TV_Room.mp4', thumbnail: '/amenities/ground-amenities.png' },
];

export default function AmenitiesModule() {
  const [activeVideo, setActiveVideo] = useState<string>(AMENITY_VIDEOS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);

  const selectedVideo = AMENITY_VIDEOS.find((v) => v.id === activeVideo) ?? AMENITY_VIDEOS[0];

  return (
    <>
      {/* Full-screen video background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video
          key={selectedVideo.src}
          src={selectedVideo.src}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#0A1128]/60 via-transparent to-transparent" />
      </div>

      {/* Right-aligned glass playlist panel */}
      <div
        className="fixed inset-x-4 bottom-[104px] top-6 md:inset-x-auto md:right-8 md:top-20 md:bottom-20 md:w-[420px] z-40
          bg-white/95 backdrop-blur-3xl rounded-3xl border border-white
          shadow-[0_30px_70px_rgba(15,23,42,0.2)]
          flex flex-col pointer-events-auto select-none text-slate-800 overflow-hidden"
      >
        {/* Header */}
        <div className="px-8 pt-8 pb-5 bg-gradient-to-b from-blue-50/50 to-transparent border-b border-slate-200/80">
          <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 font-sans">Amenities Suite</h2>
          <p className="text-[10px] text-slate-500 font-bold tracking-wide uppercase mt-0.5">
            {AMENITY_VIDEOS.length} cinematic showcases
          </p>
        </div>

        {/* Video List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3 scrollbar-none">
          {AMENITY_VIDEOS.map((video) => {
            const isActive = activeVideo === video.id;
            return (
              <button
                key={video.id}
                onClick={() => setActiveVideo(video.id)}
                className={`
                  relative flex items-center gap-4 px-4 py-3.5 rounded-2xl
                  transition-all duration-300 cursor-pointer text-left w-full border
                  ${isActive
                    ? 'bg-[#EEF2FF] border-blue-200 text-[#2563EB] shadow-sm font-extrabold scale-[1.01]'
                    : 'bg-slate-50/80 border-slate-200/60 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }
                `}
              >
                {/* Thumbnail */}
                <div className="w-16 h-12 rounded-xl overflow-hidden flex-shrink-0 relative border border-slate-200">
                  <img
                    src={video.thumbnail}
                    alt={video.label}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                  {isActive && (
                    <div className="absolute inset-0 bg-[#2563EB]/80 flex items-center justify-center">
                      {isPlaying ? (
                        <Pause size={14} className="text-white" />
                      ) : (
                        <Play size={14} className="text-white ml-0.5" />
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <p className={`text-xs font-black uppercase tracking-wider ${isActive ? 'text-[#2563EB]' : 'text-slate-900'}`}>
                    {video.label}
                  </p>
                  <p className="text-[9px] text-slate-400 font-semibold mt-0.5 uppercase tracking-wide">4K Cinematic Video</p>
                </div>

                {isActive && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#2563EB] shadow-[0_0_8px_#2563EB]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Now Playing Bar */}
        <div className="px-8 py-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between">
          <div>
            <p className="text-[8px] font-extrabold uppercase tracking-wider text-slate-400">Now Playing</p>
            <p className="text-xs font-black text-[#2563EB] mt-0.5 uppercase tracking-wider">{selectedVideo.label}</p>
          </div>
          <span className="text-[9px] font-extrabold bg-blue-100 text-[#2563EB] border border-blue-200 px-2.5 py-1 rounded-full uppercase">Active</span>
        </div>
      </div>
    </>
  );
}
