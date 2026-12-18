
'use client';

import React, { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import './ConstructionUpdates.css';

import DecImg1 from '../../../assets/indu-coral/construction/Dec1.webp';
import DecImg2 from '../../../assets/indu-coral/construction/Dec2.webp';
import DecImg3 from '../../../assets/indu-coral/construction/Dec3.webp';
import DecImg4 from '../../../assets/indu-coral/construction/Dec4.webp';
import DecImg5 from '../../../assets/indu-coral/construction/Dec5.webp';

import popup11 from '../../../assets/indu-coral/construction/Dec1_popup.webp';
import popup12 from '../../../assets/indu-coral/construction/Dec2_popup.webp';
import popup13 from '../../../assets/indu-coral/construction/Dec3_popup.webp';
import popup14 from '../../../assets/indu-coral/construction/Dec4_popup.webp';
import popup15 from '../../../assets/indu-coral/construction/Dec5_popup.webp';

import popup1 from '../../../assets/indu-coral/construction/Nov1_popup.webp';
import popup2 from '../../../assets/indu-coral/construction/Nov2_popup.webp';
import popup3 from '../../../assets/indu-coral/construction/Nov3_popup.webp';
import popup4 from '../../../assets/indu-coral/construction/Nov4_popup.webp';
import popup5 from '../../../assets/indu-coral/construction/Nov5_popup.webp';


import popup6 from '../../../assets/indu-coral/construction/1Oct_popup.webp';
import popup7 from '../../../assets/indu-coral/construction/2sep_popup.webp';
import popup8 from '../../../assets/indu-coral/construction/3Aug_popup.webp';
import popup9 from '../../../assets/indu-coral/construction/4july_popup.webp';
import popup10 from '../../../assets/indu-coral/construction/5june_popup.webp';

import GalleryLightbox, { LightboxPhoto } from './GalleryLightbox';

interface UpdateItem {
  id: string;
  image?: StaticImageData;
  popupImage: StaticImageData;
  month: string;
  subtitle: string;
  title: string;
  isLatest?: boolean;
}

const updates: UpdateItem[] = [
  {
    id: 'dec-2026-1',
    image: DecImg1,
    popupImage: popup11,
    month: 'December 2026',
    subtitle: 'Construction Progress',
    title: 'December 2026',
    isLatest: true,
  },
  {
    id: 'dec-2026-2',
    image: DecImg2,
    popupImage: popup12,
    month: 'December 2026',
    subtitle: 'Construction Progress',
    title: 'December 2026',
  },
  {
    id: 'dec-2026-3',
    image: DecImg3,
    popupImage: popup13,
    month: 'December 2026',
    subtitle: 'Construction Progress',
    title: 'December 2026',
  },
  {
    id: 'dec-2026-4',
    image: DecImg4,
    popupImage: popup14,
    month: 'December 2026',
    subtitle: 'Construction Progress',
    title: 'December 2026',
  },
  {
    id: 'dec-2026-5',
    image: DecImg5,
    popupImage: popup15,
    month: 'December 2026',
    subtitle: 'Construction Progress',
    title: 'December 2026',
  },

  // Only shows in popup (no card on the page grid)
  {
    id: 'nov-2026-1',
    popupImage: popup1,
    month: 'November 2026',
    subtitle: 'Construction Progress',
    title: 'November 2026',
  },
  {
    id: 'nov-2026-2',
    popupImage: popup2,
    month: 'November 2026',
    subtitle: 'Construction Progress',
    title: 'November 2026',
  },
  {
    id: 'nov-2026-3',
    popupImage: popup3,
    month: 'November 2026',
    subtitle: 'Construction Progress',
    title: 'November 2026',
  },
  {
    id: 'nov-2026-4',
    popupImage: popup4,
    month: 'November 2026',
    subtitle: 'Construction Progress',
    title: 'November 2026',
  },
  {
    id: 'nov-2026-5',
    popupImage: popup5,
    month: 'November 2026',
    subtitle: 'Construction Progress',
    title: 'November 2026',
  },
  {
    id: 'oct-2026',
    popupImage: popup6,
    month: 'October 2026',
    subtitle: 'Construction Progress',
    title: 'October 2026',
  },
  {
    id: 'sep-2026',
    popupImage: popup7,
    month: 'September 2026',
    subtitle: 'Construction Progress',
    title: 'September 2026',
  },
  {
    id: 'aug-2026',
    popupImage: popup8,
    month: 'August 2026',
    subtitle: 'Construction Progress',
    title: 'August 2026',
  },
  {
    id: 'jul-2026',
    popupImage: popup9,
    month: 'July 2026',
    subtitle: 'Construction Progress',
    title: 'July 2026',
  },
  {
    id: 'jun-2026',
    popupImage: popup10,
    month: 'June 2026',
    subtitle: 'Construction Progress',
    title: 'June 2026',
  },
];

export const ConstructionUpdates: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Only items with an image are shown on the page grid (1 Featured + 4 Side Cards)
  const gridUpdates = updates.filter(
    (item): item is UpdateItem & { image: StaticImageData } => Boolean(item.image)
  );
  const latestUpdate = gridUpdates[0];
  const previousUpdates = gridUpdates.slice(1);

  // ALL updates (including popup-only) are included in the Lightbox photo gallery
  const lightboxPhotos: LightboxPhoto[] = updates.map((item) => ({
    id: item.id,
    title: `Indu Coral — ${item.title || item.month}`,
    category: item.subtitle,
    image: item.popupImage,
  }));

  return (
    <section className="construction-section" id="construction-updates">
      <div className="construction-container">
        {/* Header */}
        <div className="construction-header">
          <div className="construction-badge">
            <span className="construction-badge-dot" aria-hidden="true" />
            <span>Project status</span>
          </div>

          <h2 className="construction-title">
            Construction updates from the site
          </h2>

          <p className="construction-desc">
            Photos from Indu Coral in Besant Nagar, showing construction progress month by month.
          </p>

          <div className="construction-last-updated">
            Last updated: December 2026
          </div>
        </div>

        {/* Main Grid: 1 Featured Left + 2x2 Grid Right */}
        <div className="construction-grid">
          {/* Featured Large Card (Left) */}
          <div
            className="construction-featured-card"
            onClick={() => setLightboxIndex(0)}
            role="button"
            tabIndex={0}
            aria-label={`View full photo for ${latestUpdate.month}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setLightboxIndex(0);
              }
            }}
          >
            <div className="construction-featured-img-wrap">
              <span className="construction-badge-latest">Latest update</span>
              <Image
                src={latestUpdate.image}
                alt={`Indu Coral construction progress - ${latestUpdate.month}`}
                className="construction-featured-img"
                priority
              />
              <div className="construction-card-overlay" aria-hidden="true" />
              <div className="construction-card-hover-info construction-card-hover-info--featured">
                <span className="construction-card-subtitle">{latestUpdate.subtitle}</span>
                <h3 className="construction-card-title">{latestUpdate.title}</h3>
              </div>
            </div>
            <span className="construction-month-label">{latestUpdate.month}</span>
          </div>

          {/* 2x2 Grid (Right) */}
          <div className="construction-side-grid">
            {previousUpdates.map((item, idx) => (
              <div
                key={item.id}
                className="construction-card"
                onClick={() => setLightboxIndex(idx + 1)}
                role="button"
                tabIndex={0}
                aria-label={`View full photo for ${item.month}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setLightboxIndex(idx + 1);
                  }
                }}
              >
                <div className="construction-card-img-wrap">
                  <Image
                    src={item.image}
                    alt={`Indu Coral construction progress - ${item.month}`}
                    className="construction-card-img"
                  />
                  <div className="construction-card-overlay" aria-hidden="true" />
                  <div className="construction-card-hover-info">
                    <span className="construction-card-subtitle">{item.subtitle}</span>
                    <h3 className="construction-card-title">{item.title}</h3>
                  </div>
                </div>
                <span className="construction-month-label">{item.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal matching GallerySection ("A closer look at Indu Coral") */}
      <GalleryLightbox
        photos={lightboxPhotos}
        currentIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(index) => setLightboxIndex(index)}
      />
    </section>
  );
};

export default ConstructionUpdates;
