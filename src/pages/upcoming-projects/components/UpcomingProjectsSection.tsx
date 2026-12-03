'use client';

import React, { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { ArrowRight } from 'lucide-react';
import vismayaImg from '@/assets/gallery/Image.webp';
import beachHavenImg from '@/assets/gallery/Image (1).webp';
import '@/components/VisionMission.css';
import './UpcomingProjectsSection.css';

interface UpcomingProject {
  id: string;
  name: string;
  location: string;
  description: string;
  status: string;
  category: 'all' | 'launching-soon';
  image: StaticImageData;
}

const upcomingProjects: UpcomingProject[] = [
  {
    id: 'vismaya',
    name: 'Vismaya',
    location: 'Besant Nagar, Chennai',
    description: 'Residential · Plans and details at launch',
    status: 'Details coming soon',
    category: 'launching-soon',
    image: vismayaImg,
  },
  {
    id: 'beach-haven',
    name: 'Beach Haven',
    location: 'Thiruvanmiyur, Chennai',
    description: 'Residential · Plans and details at launch',
    status: 'Details coming soon',
    category: 'launching-soon',
    image: beachHavenImg,
  },
];

export const UpcomingProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'launching-soon'>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? upcomingProjects
      : upcomingProjects.filter((p) => p.category === activeFilter);

  const handleGetUpdatesClick = () => {
    const el = document.getElementById('launch-updates');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="upcoming-section" id="upcoming-projects">
      <div className="upcoming-container">
        {/* Header */}
        <div className="vm-header">
          <div className="vm-tag">
            <span className="vm-tag-square" aria-hidden="true" />
            <span className="vm-tag-text">Upcoming Projects</span>
          </div>

          <h1 className="vm-title">Coming soon from Indu Housing</h1>

          <p className="upcoming-subtitle">
            Two new projects on plan in Besant Nagar and Thiruvanmiyur.
          </p>

          {/* Filter Pills */}
          <div className="upcoming-filters" role="tablist" aria-label="Filter upcoming projects">
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              className={`upcoming-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All ({upcomingProjects.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'launching-soon'}
              className={`upcoming-filter-btn ${activeFilter === 'launching-soon' ? 'active' : ''}`}
              onClick={() => setActiveFilter('launching-soon')}
            >
              Launching Soon
            </button>
          </div>
        </div>

        {/* 2-Column Project Cards Grid */}
        <div className="upcoming-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="upcoming-card">
              <div className="upcoming-card-img-wrap">
                <Image
                  src={project.image}
                  alt={`${project.name} — ${project.location}`}
                  className="upcoming-card-img"
                  priority
                />
              </div>

              <div className="upcoming-card-body">
                <h2 className="upcoming-card-title">{project.name}</h2>
                <p className="upcoming-card-location">{project.location}</p>
                <p className="upcoming-card-desc">{project.description}</p>

                <div className="upcoming-card-footer">
                  <span className="upcoming-card-status">{project.status}</span>

                  <button
                    type="button"
                    className="btn-primary-blue upcoming-card-btn"
                    onClick={handleGetUpdatesClick}
                  >
                    <span>Get Launch Updates</span>
                    <span className="btn-icon-box">
                      <ArrowRight size={15} strokeWidth={2.2} />
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingProjectsSection;
