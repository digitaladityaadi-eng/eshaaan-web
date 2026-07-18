/**
 * GalleryModule.tsx — Full-screen blurred gallery grid
 *
 * Full-screen overlay with filter pills (All/Exterior/Interior).
 * Premium masonry grid of gallery images with full-screen expand on click.
 */
'use client';

import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

type GalleryFilter = 'all' | 'exterior' | 'interior';

interface GalleryImage {
  src: string;
  label: string;
  category: 'exterior' | 'interior';
}

const GALLERY_IMAGES: GalleryImage[] = [
  { src: '/ExGallery/ExGallery_1.png', label: 'Aerial View', category: 'exterior' },
  { src: '/ExGallery/ExGallery_2.png', label: 'Riverside', category: 'exterior' },
  { src: '/ExGallery/ExGallery_3.png', label: 'Podium Garden', category: 'exterior' },
  { src: '/ExGallery/ExGallery_4.png', label: 'Tower Frontage', category: 'exterior' },
  { src: '/ExGallery/ExGallery_5.png', label: 'Pool Deck', category: 'exterior' },
  { src: '/ExGallery/ExGallery_6.png', label: 'Landscape Walk', category: 'exterior' },
  { src: '/ExGallery/ExGallery_7.png', label: 'Night View', category: 'exterior' },
  { src: '/ExGallery/ExGallery_8.png', label: 'Entrance Gate', category: 'exterior' },
  { src: '/ExGallery/ExGallery_9.png', label: 'Community Space', category: 'exterior' },
  { src: '/ExGallery/ExGallery_10.png', label: 'Waterfront', category: 'exterior' },
  { src: '/ExGallery/ExGallery_11.png', label: 'Clubhouse', category: 'exterior' },
  { src: '/ExGallery/ExGallery_12.png', label: 'Panoramic', category: 'exterior' },
  { src: '/Interior/Interior_1.png', label: 'Living Room', category: 'interior' },
  { src: '/Interior/Interior_2.png', label: 'Master Bedroom', category: 'interior' },
  { src: '/Interior/Interior_3.png', label: 'Kitchen', category: 'interior' },
  { src: '/Interior/Interior_4.png', label: 'Dining Area', category: 'interior' },
];

const FILTER_PILLS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
];

export default function GalleryModule() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const filteredImages = filter === 'all'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === filter);

  return (
    <>
      {/* Full-screen blurred grid layer */}
      <div
        className="fixed inset-0 z-30 bg-[#0A1128]/85 backdrop-blur-xl
          pointer-events-auto select-none overflow-hidden
          flex flex-col pl-4 pr-4 pt-4 pb-[104px] md:pb-4 md:pl-[120px]"
      >
        {/* Top bar: Title + Filter pills */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-0 md:px-16 pt-6 md:pt-10 pb-4 md:pb-6">
          <div>
            <h2 className="text-lg font-bold uppercase tracking-wider text-white">Gallery</h2>
            <p className="text-[10px] text-white/40 tracking-wide uppercase mt-1">
              {filteredImages.length} visuals — tap to expand
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-[#0A1128]/60 backdrop-blur-lg rounded-full p-1 border border-[#D4AF37]/20 self-start md:self-auto overflow-x-auto w-full md:w-auto">
            {FILTER_PILLS.map((pill) => {
              const isActive = filter === pill.id;
              return (
                <button
                  key={pill.id}
                  onClick={() => setFilter(pill.id)}
                  className={`
                    px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                    transition-all duration-200 cursor-pointer flex-shrink-0
                    ${isActive
                      ? 'bg-[#D4AF37] text-[#0A1128] shadow-[0_2px_12px_rgba(212,175,55,0.4)]'
                      : 'text-white/50 hover:text-white/80'
                    }
                  `}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Image Grid */}
        <div className="flex-1 overflow-y-auto px-0 md:px-16 pb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {filteredImages.map((img, i) => (
              <button
                key={img.src}
                onClick={() => setExpandedImage(img.src)}
                className="relative group rounded-xl overflow-hidden cursor-pointer aspect-[16/10]
                  bg-[#0A1128]/40 border border-white/[0.06] hover:border-[#D4AF37]/30
                  transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  draggable={false}
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128]/80 via-transparent to-transparent
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300
                  flex items-end p-3"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white/90">{img.label}</span>
                    <ZoomIn size={14} className="text-[#D4AF37]" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Full-screen expanded image overlay */}
      {expandedImage && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center pointer-events-auto cursor-pointer"
          onClick={() => setExpandedImage(null)}
        >
          <img
            src={expandedImage}
            alt="Expanded gallery view"
            className="max-w-full max-h-full object-contain"
            draggable={false}
          />
          <button
            onClick={() => setExpandedImage(null)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-lg
              flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20
              transition-all cursor-pointer border border-white/10"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </>
  );
}
