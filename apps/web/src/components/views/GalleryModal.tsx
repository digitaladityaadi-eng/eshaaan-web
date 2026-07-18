/**
 * src/components/views/GalleryModal.tsx — Enterprise Gallery Suite
 *
 * Enforces JSW-Realty / Godrej luxury white & electric blue (#0070F3 / #0B2545) styling.
 * Connects all 23 Exterior HD Renders and 8 Luxury Interior Suites.
 */
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EXTERIOR_ITEMS = Array.from({ length: 23 }, (_, i) => ({
  id: `ex-${i + 1}`,
  title: `Exterior Perspective View #${i + 1}`,
  category: 'Exterior & Facade',
  imgUrl: `/ExGallery/ExGallery_${i + 1}.png`,
}));

const INTERIOR_ITEMS = Array.from({ length: 8 }, (_, i) => ({
  id: `in-${i + 1}`,
  title: `Luxury Interior Suite #${i + 1}`,
  category: 'Interior & Living',
  imgUrl: `/Interior/Interior_${i + 1}.png`,
}));

interface GalleryModalProps {
  onClose: () => void;
}

export default function GalleryModal({ onClose }: GalleryModalProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'exterior' | 'interior'>('all');
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const displayedItems =
    activeTab === 'all'
      ? [...EXTERIOR_ITEMS, ...INTERIOR_ITEMS]
      : activeTab === 'exterior'
      ? EXTERIOR_ITEMS
      : INTERIOR_ITEMS;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-[#0B2545]/60 backdrop-blur-md pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 28, stiffness: 320 }}
          className="w-full max-w-6xl max-h-[90vh] bg-white rounded-3xl shadow-[0_30px_70px_rgba(0,112,243,0.2)] border border-white/80 overflow-hidden flex flex-col text-[#0B2545]"
        >
          {/* Header */}
          <div className="px-8 py-5 border-b border-[#0B2545]/10 flex items-center justify-between bg-gradient-to-r from-[#EFEFEF] to-white flex-shrink-0">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-[#0070F3]" />
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#0070F3] uppercase">
                  HD VISUAL ARCHIVE
                </p>
                <h2 className="text-xl font-bold text-[#0B2545] tracking-tight mt-0.5">
                  Architectural & Interior Gallery
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Tab Toggle */}
              <div className="flex rounded-full bg-[#0B2545]/6 p-1 border border-[#0B2545]/10">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'all'
                      ? 'bg-[#0070F3] text-white shadow-md'
                      : 'bg-transparent text-[#0B2545]/60 hover:text-[#0B2545]'
                  }`}
                >
                  All ({EXTERIOR_ITEMS.length + INTERIOR_ITEMS.length})
                </button>
                <button
                  onClick={() => setActiveTab('exterior')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'exterior'
                      ? 'bg-[#0070F3] text-white shadow-md'
                      : 'bg-transparent text-[#0B2545]/60 hover:text-[#0B2545]'
                  }`}
                >
                  Exterior ({EXTERIOR_ITEMS.length})
                </button>
                <button
                  onClick={() => setActiveTab('interior')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                    activeTab === 'interior'
                      ? 'bg-[#0070F3] text-white shadow-md'
                      : 'bg-transparent text-[#0B2545]/60 hover:text-[#0B2545]'
                  }`}
                >
                  Interior ({INTERIOR_ITEMS.length})
                </button>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-[#0B2545]/10 text-[#0B2545] hover:bg-[#0070F3] hover:text-white transition-colors flex items-center justify-center font-bold text-sm cursor-pointer"
                aria-label="Close gallery modal"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Content Grid */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {displayedItems.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedImg(item.imgUrl)}
                  className="group relative rounded-2xl overflow-hidden border border-[#0B2545]/15 bg-[#EFEFEF] shadow-sm hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="aspect-video w-full overflow-hidden bg-white/50">
                    <img
                      src={item.imgUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-3.5 bg-white">
                    <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#0070F3]/10 text-[#0070F3]">
                      {item.category}
                    </span>
                    <h4 className="text-xs font-bold text-[#0B2545] mt-1.5 truncate">{item.title}</h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Full Screen Image Lightbox Modal if an item is clicked */}
          {selectedImg && (
            <div
              className="absolute inset-0 z-50 bg-[#0B2545]/90 backdrop-blur-xl flex items-center justify-center p-6"
              onClick={() => setSelectedImg(null)}
            >
              <div className="relative max-w-5xl max-h-full flex flex-col items-center">
                <img
                  src={selectedImg}
                  alt="Full resolution preview"
                  className="max-h-[80vh] max-w-full object-contain rounded-2xl shadow-2xl border border-white/30"
                />
                <button
                  onClick={() => setSelectedImg(null)}
                  className="mt-4 px-6 py-2 rounded-full bg-white text-[#0B2545] font-bold text-xs uppercase tracking-wider hover:bg-[#0070F3] hover:text-white transition-colors shadow-lg cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="px-8 py-3.5 bg-[#EFEFEF] border-t border-[#0B2545]/10 flex items-center justify-between text-xs text-[#0B2545]/70 flex-shrink-0">
            <span>High-Definition Asset Pipeline — Double-height Lobbies, Club Decks, Riverfront Facades</span>
            <span className="font-semibold text-[#0070F3]">31 Total HD Visual Suites</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
