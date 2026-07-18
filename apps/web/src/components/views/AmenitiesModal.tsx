/**
 * src/components/views/AmenitiesModal.tsx — Cinematic Widescreen Amenities Theater
 *
 * Enforces Requirement #1 & #3:
 * 1. Dark Navy (#0A1128) & Champagne Gold (#D4AF37) theme
 * 2. Full widescreen cinema aspect ratio box (aspect-video) inside a high-blur overlay (`bg-[#0A1128]/95 backdrop-blur-3xl`)
 * 3. Custom minimal glass controls, interactive timeline bar, and elegant Framer Motion transitions
 * 4. Strictly ZERO clunky text description boxes — Pure HD Cinema & Visuals.
 */
'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AmenityVideo {
  id: string;
  title: string;
  category: string;
  videoUrl: string;
}

const AMENITY_VIDEOS: AmenityVideo[] = [
  { id: 'gym', title: 'Indoor Gym & Fitness Club', category: 'Wellness & Health', videoUrl: '/videos/Indoor_Gym.mp4' },
  { id: 'kids', title: 'Children Arena & Play Zone', category: 'Recreation', videoUrl: '/videos/KidsPlay.mp4' },
  { id: 'banquet', title: 'Multipurpose Banquet Hall', category: 'Social & Events', videoUrl: '/videos/Multipurpose.mp4' },
  { id: 'pond', title: 'Ecological Central Pond & Deck', category: 'Nature & Landscape', videoUrl: '/videos/Pond_2.mp4' },
  { id: 'tv_room', title: 'Luxury Club TV & Lounge Room', category: 'Clubhouse', videoUrl: '/videos/TV_Room.mp4' },
];

const AMENITY_RENDERS = [
  { title: 'Olympic Pool & Cabanas', img: '/amenities/pool_view.png', category: 'Water Sports' },
  { title: 'Open Air Gym & Calisthenics', img: '/amenities/OpenGym.png', category: 'Wellness' },
  { title: 'Zen Yoga Pavilion', img: '/amenities/Yoga.png', category: 'Wellness' },
  { title: 'Ground Floor Master Courtyard', img: '/amenities/ground_amenities.png', category: 'Landscape' },
  { title: 'Podium Garden & Jogging Track', img: '/amenities/podium-amenities.png', category: 'Landscape' },
  { title: 'Rooftop Stargazing & Barbecue Deck', img: '/amenities/rooftop-amenities.png', category: 'Rooftop' },
];

interface AmenitiesModalProps {
  onClose: () => void;
}

export default function AmenitiesModal({ onClose }: AmenitiesModalProps) {
  const [activeVideo, setActiveVideo] = useState<AmenityVideo>(AMENITY_VIDEOS[0]);
  const [activeTab, setActiveTab] = useState<'videos' | 'gallery'>('videos');
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  // Video Controls State
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const total = videoRef.current.duration;
    if (total > 0) {
      setProgress((current / total) * 100);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const seekTo = (Number(e.target.value) / 100) * videoRef.current.duration;
    videoRef.current.currentTime = seekTo;
    setProgress(Number(e.target.value));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-[#0A1128]/95 backdrop-blur-3xl pointer-events-auto select-none font-sans">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="w-full max-w-7xl max-h-[92vh] bg-[#0A1128]/90 rounded-[2.5rem] shadow-[0_30px_90px_rgba(0,0,0,0.9)] border border-[#D4AF37]/30 overflow-hidden flex flex-col text-white"
        >
          {/* Header Bar */}
          <div className="px-8 py-4 border-b border-[#D4AF37]/20 flex items-center justify-between bg-[#132247]/50 flex-shrink-0">
            <div className="flex items-center gap-3.5">
              <span className="w-3 h-3 rounded-full bg-[#D4AF37] shadow-[0_0_12px_#D4AF37]" />
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#D4AF37] uppercase">
                  CINEMATIC LIFESTYLE THEATER
                </p>
                <h2 className="text-xl font-extrabold text-white tracking-tight mt-0.5">
                  Eshaaan Clubhouse & Widescreen Walkthroughs
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Tab Toggle */}
              <div className="flex rounded-full bg-[#0A1128] p-1 border border-[#D4AF37]/30">
                <button
                  onClick={() => setActiveTab('videos')}
                  className={`px-6 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'videos'
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#b8952b] text-[#0A1128] shadow-lg'
                      : 'bg-transparent text-white/70 hover:text-white'
                  }`}
                >
                  🎬 Widescreen Cinema ({AMENITY_VIDEOS.length})
                </button>
                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`px-6 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'gallery'
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#b8952b] text-[#0A1128] shadow-lg'
                      : 'bg-transparent text-white/70 hover:text-white'
                  }`}
                >
                  🖼️ HD Renders ({AMENITY_RENDERS.length})
                </button>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-[#D4AF37] hover:text-[#0A1128] transition-all flex items-center justify-center font-bold text-sm cursor-pointer border border-[#D4AF37]/30"
                aria-label="Close cinema modal"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8">
            {activeTab === 'videos' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full items-center">
                {/* Left: Widescreen Cinema Aspect-Video Box (8 Cols) */}
                <div className="lg:col-span-8 flex flex-col gap-4">
                  <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-[#0A1128] shadow-[0_0_80px_rgba(212,175,55,0.2)] border-2 border-[#D4AF37]/40 group">
                    <AnimatePresence mode="wait">
                      <motion.video
                        key={activeVideo.videoUrl}
                        ref={videoRef}
                        src={activeVideo.videoUrl}
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        onTimeUpdate={handleTimeUpdate}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="w-full h-full object-cover"
                        onClick={togglePlay}
                      />
                    </AnimatePresence>

                    {/* Custom Minimal Glass Play Controls Overlay */}
                    <div className="absolute inset-x-4 bottom-4 z-20 flex flex-col gap-2 p-3.5 rounded-2xl bg-[#0A1128]/80 backdrop-blur-xl border border-[#D4AF37]/30 opacity-90 group-hover:opacity-100 transition-opacity">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={togglePlay}
                            className="w-9 h-9 rounded-full bg-[#D4AF37] text-[#0A1128] flex items-center justify-center text-sm font-extrabold hover:scale-105 transition-transform cursor-pointer"
                          >
                            {isPlaying ? '⏸' : '▶'}
                          </button>
                          <button
                            onClick={toggleMute}
                            className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center text-xs hover:bg-white/20 transition-colors cursor-pointer"
                          >
                            {isMuted ? '🔇' : '🔊'}
                          </button>
                          <div>
                            <span className="text-[9px] font-extrabold text-[#D4AF37] uppercase tracking-wider block">
                              {activeVideo.category}
                            </span>
                            <span className="text-xs font-bold text-white block truncate">
                              {activeVideo.title}
                            </span>
                          </div>
                        </div>

                        <span className="text-[10px] font-extrabold tracking-widest text-[#D4AF37] uppercase px-2.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">
                          HD 60FPS CINEMA
                        </span>
                      </div>

                      {/* Interactive Progress Bar */}
                      <div className="w-full flex items-center gap-2">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={progress}
                          onChange={handleSeek}
                          className="w-full accent-[#D4AF37] h-1 bg-white/20 rounded-full cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Video Selector List (4 Cols) */}
                <div className="lg:col-span-4 flex flex-col gap-3 overflow-y-auto max-h-[75vh] pr-1">
                  <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#D4AF37] uppercase px-1">
                    Select Cinema Walkthrough
                  </p>
                  {AMENITY_VIDEOS.map((v) => {
                    const isSelected = activeVideo.id === v.id;
                    return (
                      <button
                        key={v.id}
                        onClick={() => {
                          setActiveVideo(v);
                          setIsPlaying(true);
                          setProgress(0);
                        }}
                        className={`flex items-center gap-4 p-4 rounded-2xl text-left transition-all border cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-r from-[#D4AF37]/20 to-transparent border-[#D4AF37] shadow-xl scale-[1.02]'
                            : 'bg-[#132247]/60 hover:bg-[#132247] border-[#D4AF37]/20'
                        }`}
                      >
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-base ${
                          isSelected ? 'bg-[#D4AF37] text-[#0A1128] shadow-[0_0_15px_rgba(212,175,55,0.6)]' : 'bg-white/10 text-white'
                        }`}>
                          ▶
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[9px] font-extrabold text-[#D4AF37] uppercase tracking-wider">
                            {v.category}
                          </p>
                          <h4 className="text-sm font-bold text-white truncate mt-0.5">{v.title}</h4>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Renders Grid */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {AMENITY_RENDERS.map((render, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -6, scale: 1.01 }}
                    onClick={() => setSelectedImg(render.img)}
                    className="group relative rounded-2xl overflow-hidden border border-[#D4AF37]/30 bg-[#132247] shadow-xl cursor-pointer"
                  >
                    <div className="aspect-video w-full overflow-hidden">
                      <img
                        src={render.img}
                        alt={render.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-4 bg-[#0A1128] flex items-center justify-between border-t border-[#D4AF37]/20">
                      <h4 className="text-xs font-bold text-white truncate">{render.title}</h4>
                      <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
                        {render.category}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Full Screen Image Lightbox Modal if a render is clicked */}
          {selectedImg && (
            <div
              className="absolute inset-0 z-50 bg-[#0A1128]/95 backdrop-blur-2xl flex items-center justify-center p-6"
              onClick={() => setSelectedImg(null)}
            >
              <div className="relative max-w-6xl max-h-full flex flex-col items-center">
                <img
                  src={selectedImg}
                  alt="Full resolution preview"
                  className="max-h-[82vh] max-w-full object-contain rounded-2xl shadow-2xl border border-[#D4AF37]/40"
                />
                <button
                  onClick={() => setSelectedImg(null)}
                  className="mt-4 px-8 py-2.5 rounded-full bg-[#D4AF37] text-[#0A1128] font-extrabold text-xs uppercase tracking-wider hover:bg-white transition-colors shadow-xl cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          )}

          {/* Footer Bar */}
          <div className="px-8 py-3.5 bg-[#132247]/60 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs text-white/70 font-semibold flex-shrink-0">
            <span>Enterprise Widescreen WebGL & Framer Motion Cinema Engine</span>
            <span className="text-[#D4AF37] font-bold">12 Acres Riverfront Luxury Clubhouse</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
