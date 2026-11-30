'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/helpers';
import { PHOTOGRAPHY, PHOTOGRAPHY_PROJECTS, ENGINEERING } from '@/lib/constants';
import { useCursor } from '@/app/tracking/cursor-context';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useParams } from 'next/navigation';
import { Suspense } from 'react';

const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

// Detailed project data for photography case studies
const PHOTOGRAPHY_CASE_STUDIES: Record<string, {
  title: string;
  category: string;
  description: string;
  longDescription: string;
  duration: string;
  gear: string[];
  approach: string[];
  highlights: string[];
  images: string[];
  stats: { label: string; value: string }[];
}> = {
  'events': {
    title: 'Event Photography',
    category: 'Events',
    description: 'Capturing the energy, emotion, and decisive moments of live events and performances.',
    longDescription: 'Event photography demands anticipation, technical precision, and the ability to disappear into the crowd while remaining hyper-aware of every unfolding moment. This body of work spans concerts, conferences, festivals, and cultural celebrations — each requiring a different visual language but unified by the pursuit of authentic human connection under unpredictable lighting.',
    duration: '2021 — Present',
    gear: ['Sony A7R IV', 'Sony A9 II', 'GM 24-70mm f/2.8', 'GM 70-200mm f/2.8', 'GM 16-35mm f/2.8', 'Profoto A10', 'Godox V1'],
    approach: [
      'Pre-event venue scouting for light mapping and position planning',
      'Dual-body setup: wide for context, telephoto for intimacy',
      'Silent shutter mode for unobtrusive documentary moments',
      'Real-time backup to dual cards + wireless tether for client review',
      'Custom picture profiles for consistent skin tones under mixed lighting',
    ],
    highlights: [
      'Shot 50+ live music events across 12 venues',
      'Official photographer for 3 annual tech conferences (2000+ attendees)',
      'Published in Rolling Stone, Billboard, and regional arts journals',
      'Developed low-light workflow delivering 500+ edited images within 24 hours',
    ],
    images: [
      '/projects/events/hero.jpg',
      '/projects/events/concert-1.jpg',
      '/projects/events/concert-2.jpg',
      '/projects/events/conference.jpg',
      '/projects/events/festival.jpg',
    ],
    stats: [
      { label: 'Events Covered', value: '50+' },
      { label: 'Images Delivered', value: '25,000+' },
      { label: 'Publications', value: '12' },
      { label: 'Repeat Clients', value: '85%' },
    ],
  },
  'street': {
    title: 'Street Photography',
    category: 'Street',
    description: 'Finding poetry in the choreography of everyday urban life.',
    longDescription: 'Street photography is an exercise in patience and presence — walking the same streets until they reveal their hidden rhythms. This series explores the geometry of cities, the interplay of light and shadow, and the fleeting gestures that define public space. Shot primarily on foot across three continents, each frame is a negotiation between intention and serendipity.',
    duration: '2019 — Present',
    gear: ['Leica M11', 'Leica Summilux 35mm f/1.4', 'Leica Summicron 50mm f/2', 'Ricoh GR IIIx', 'B+W Filters'],
    approach: [
      'Single prime lens constraint for visual consistency',
      'Zone focusing at f/8 for maximum depth of field',
      'Black & white visualization in-camera (JPEG+RAW)',
      'Minimal post-processing: exposure, contrast, grain only',
      'Walking 15-20km per session, 3-4 hour windows',
    ],
    highlights: [
      'Exhibited in "Urban Perspectives" group show (2023)',
      'Featured in LensCulture Street Photography Awards (Top 100)',
      'Self-published zine "Concrete Poems" (200 copies)',
      'Ongoing series: "Shadows of [City Name]" — 5 cities documented',
    ],
    images: [
      '/projects/street/hero.jpg',
      '/projects/street/nyc-1.jpg',
      '/projects/street/tokyo-1.jpg',
      '/projects/street/london-1.jpg',
      '/projects/street/paris-1.jpg',
    ],
    stats: [
      { label: 'Cities Documented', value: '12' },
      { label: 'Frames Shot', value: '15,000+' },
      { label: 'Exhibitions', value: '3' },
      { label: 'Zines Published', value: '2' },
    ],
  },
  'portraits': {
    title: 'Portrait Photography',
    category: 'Portrait',
    description: 'Intimate studies of character revealed through collaboration and trust.',
    longDescription: 'A portrait session is a conversation without words. This work focuses on environmental portraiture — placing subjects in spaces that tell their story, using natural and shaped light to reveal rather than construct. From artists and engineers to strangers met on the street, each portrait is a negotiated truth between photographer and subject.',
    duration: '2020 — Present',
    gear: ['Sony A7R IV', 'GM 85mm f/1.4', 'GM 135mm f/1.8', 'Zeiss Batis 85mm f/1.8', 'Profoto B10', 'Large Umbrella', 'V-Flats'],
    approach: [
      'Pre-session conversation: understanding the person, not just the image',
      'Location-first approach: environment as character witness',
      'Single light + reflector/modifier for sculptural simplicity',
      'Tethered shooting for real-time collaboration',
      'Delivery: curated selection of 15-20 final images per session',
    ],
    highlights: [
      'Portrait series "Makers" — 30 craftspeople in their workshops',
      'Commissioned by MIT Technology Review for innovator profiles',
      'Album artwork for 3 independent musicians',
      'Guest lecturer: "Environmental Portraiture" at local arts center',
    ],
    images: [
      '/projects/portraits/hero.jpg',
      '/projects/portraits/maker-1.jpg',
      '/projects/portraits/maker-2.jpg',
      '/projects/portraits/artist-1.jpg',
      '/projects/portraits/musician-1.jpg',
    ],
    stats: [
      { label: 'Portraits Completed', value: '200+' },
      { label: "Makers Series", value: '30' },
      { label: 'Editorial Commissions', value: '8' },
      { label: 'Client Retention', value: '90%' },
    ],
  },
  'cultural': {
    title: 'Cultural Photography',
    category: 'Cultural',
    description: 'Documenting traditions, rituals, and the living heritage of communities.',
    longDescription: 'Cultural photography carries the weight of representation. This work emerges from long-term engagement with communities — earning access through respect, time, and reciprocity. The images document ceremonies, crafts, daily rituals, and intergenerational knowledge transfer, balancing documentary integrity with artistic interpretation.',
    duration: '2022 — Present',
    gear: ['Sony A7R IV', 'GM 24-70mm f/2.8', 'GM 70-200mm f/2.8', 'Voigtlander 35mm f/1.2', 'Portable LED panels', 'Audio recorder (Zoom H6)'],
    approach: [
      'Months of relationship-building before first frame',
      'Community review of images before publication',
      'Multimedia approach: stills + audio + field notes',
      'Prints returned to subjects as standard practice',
      'Collaborative captioning with community members',
    ],
    highlights: [
      'Documentary: "Hands That Remember" — traditional textile artisans',
      'Collaboration with cultural heritage museum for permanent collection',
      'Grant recipient: Documentary Photography Project Fund (2023)',
      'Community exhibition hosted in subjects\' village',
    ],
    images: [
      '/projects/cultural/hero.jpg',
      '/projects/cultural/textiles-1.jpg',
      '/projects/cultural/ceremony-1.jpg',
      '/projects/cultural/elders-1.jpg',
      '/projects/cultural/workshop-1.jpg',
    ],
    stats: [
      { label: 'Communities Documented', value: '6' },
      { label: 'Months in Field', value: '18+' },
      { label: 'Archive Images', value: '3,000+' },
      { label: 'Exhibitions', value: '2' },
    ],
  },
  'travel': {
    title: 'Travel Photography',
    category: 'Travel',
    description: 'Landscapes and cityscapes that capture the spirit of place.',
    longDescription: 'Travel photography here means more than postcard views — it\'s about the friction between expectation and arrival, the light that only exists at 5:47 AM, the color palette of a specific geology. This collection spans remote highlands, dense megacities, coastal edges, and desert interiors, unified by a commitment to showing places as they feel, not just as they look.',
    duration: '2018 — Present',
    gear: ['Sony A7R IV', 'GM 16-35mm f/2.8', 'GM 24-70mm f/2.8', 'GM 100-400mm', 'Gitzo Tripod', 'Lee Filters', 'DJI Mini 3 Pro'],
    approach: [
      'Slow travel: minimum 5 days per location',
      'Golden/blue hour only for landscape work',
      'Drone for establishing context (where permitted)',
      'Film simulation recipes for consistent color palette',
      'Print-first mindset: editing for 24"+ exhibition prints',
    ],
    highlights: [
      'Solo expedition: Icelandic Highlands (14 days, 2022)',
      'Published in National Geographic Traveler (online)',
      'Fine art prints collected by 12 private collectors',
      'Annual "Horizons" calendar series (2021-2024)',
    ],
    images: [
      '/projects/travel/hero.jpg',
      '/projects/travel/iceland-1.jpg',
      '/projects/travel/japan-1.jpg',
      '/projects/travel/patagonia-1.jpg',
      '/projects/travel/morocco-1.jpg',
    ],
    stats: [
      { label: 'Countries', value: '28' },
      { label: 'Fine Art Prints Sold', value: '47' },
      { label: 'Calendar Editions', value: '4' },
      { label: 'Publications', value: '6' },
    ],
  },
};

function CaseStudyLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-[var(--photo-primary)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400 font-mono text-sm tracking-wider">LOADING CASE STUDY...</p>
      </div>
    </div>
  );
}

function CaseStudyContent() {
  const params = useParams();
  const id = params.id as string;
  const project = PHOTOGRAPHY_CASE_STUDIES[id];

  const projectMeta = PHOTOGRAPHY_PROJECTS.find(p => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 20% 20%, ${PHOTOGRAPHY.background} 0%, transparent 50%),
                       radial-gradient(ellipse at 80% 80%, ${PHOTOGRAPHY.secondary}20 0%, transparent 50%),
                       #000000`,
        }}
      />

      {/* Organic pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 80C17.9 80 0 62.1 0 40S17.9 0 40 0s40 17.9 40 40-17.9 40-40 40zm0-72C22.4 8 8 22.4 8 40s14.4 32 32 32 32-14.4 32-32-14.4-32-32-32z' fill='none' stroke='%23ff9e00' fill-opacity='0.02' stroke-opacity='0.02' stroke-width='0.5'/%3E%3C/svg%3E")`,
        backgroundSize: '160px 160px',
      }} />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation */}
        <header className="px-6 py-6 md:px-12">
          <motion.nav
            className="flex items-center justify-between max-w-7xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
          >
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-mono tracking-widest text-gray-400 hover:text-white transition-colors"
            >
              ANISH SADVILKAR
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/engineering" className="text-sm font-medium tracking-wide text-gray-400 hover:text-white transition-colors">
                ENGINEERING
              </Link>
              <Link href="/photography" className="text-sm font-medium tracking-wide text-white transition-colors">
                PHOTOGRAPHY
              </Link>
            </div>
          </motion.nav>
        </header>

        {/* Content */}
        <main className="flex-1 px-6 md:px-12 py-8 md:py-16">
          <motion.div
            className="max-w-7xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut }}
          >
            {/* Back Link */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <Link
                href="/photography"
                className="inline-flex items-center gap-2 text-sm font-mono tracking-wider text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
                BACK TO GALLERIES
              </Link>
            </motion.div>

            {/* Hero */}
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 mb-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <span className="text-xs font-mono tracking-widest uppercase" style={{ color: PHOTOGRAPHY.primary }}>
                  {project.category}
                </span>
                <span className="w-1 h-1 rounded-full" style={{ background: PHOTOGRAPHY.primary }} />
                <span className="text-xs font-mono tracking-widest text-gray-400">{project.duration}</span>
              </motion.div>

              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                {project.title}
              </motion.h1>

              <motion.p
                className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                {project.description}
              </motion.p>
            </motion.div>

            {/* Hero Image Placeholder */}
            <motion.div
              className="relative rounded-2xl overflow-hidden mb-16 aspect-[16/9] max-w-5xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              style={{
                background: `linear-gradient(135deg, ${PHOTOGRAPHY.background} 0%, #000000 100%)`,
              }}
            >
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 80C17.9 80 0 62.1 0 40S17.9 0 40 0s40 17.9 40 40-17.9 40-40 40zm0-72C22.4 8 8 22.4 8 40s14.4 32 32 32 32-14.4 32-32-14.4-32-32-32z' fill='none' stroke='%23ff9e00' fill-opacity='0.02' stroke-opacity='0.02' stroke-width='0.5'/%3E%3C/svg%3E")`,
                backgroundSize: '160px 160px',
              }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <svg className="w-16 h-16 mx-auto mb-4" style={{ color: PHOTOGRAPHY.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0013.07 7H14a2 2 0 012 2v5a2 2 0 01-2 2h-2.93a2 2 0 00-1.664.89l-.812 1.22A2 2 0 0110.07 16H6.07a2 2 0 01-1.664-.89l-.812-1.22A2 2 0 003 14V9z" />
                  </svg>
                  <p className="text-gray-500 font-mono text-sm tracking-wider">GALLERY IMAGERY</p>
                  <p className="text-gray-700 text-xs mt-1">Add images to /public/projects/{projectMeta?.id}/</p>
                </div>
              </div>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Details */}
              <motion.div
                className="lg:col-span-2 space-y-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                {/* Overview */}
                <section>
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                    <span className="w-1 h-6" style={{ background: PHOTOGRAPHY.primary }} />
                    OVERVIEW
                  </h2>
                  <p className="text-gray-300 leading-relaxed text-lg">{project.longDescription}</p>
                </section>

                {/* Approach */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <span className="w-1 h-6" style={{ background: PHOTOGRAPHY.primary }} />
                    APPROACH & METHODOLOGY
                  </h2>
                  <div className="space-y-4">
                    {project.approach.map((item, i) => (
                      <motion.div
                        key={i}
                        className="bg-black/30 backdrop-blur-xl rounded-xl p-5 border border-white/10 flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i, duration: 0.4 }}
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs" style={{ background: `${PHOTOGRAPHY.primary}20`, color: PHOTOGRAPHY.primary }}>
                          {i + 1}
                        </div>
                        <p className="text-gray-300">{item}</p>
                      </motion.div>
                    ))}
                  </div>
                </section>

                {/* Highlights */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <span className="w-1 h-6" style={{ background: PHOTOGRAPHY.primary }} />
                    HIGHLIGHTS
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {project.highlights.map((highlight, i) => (
                      <motion.div
                        key={i}
                        className="bg-black/30 backdrop-blur-xl rounded-xl p-5 border border-white/10 flex items-start gap-3"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 * i, duration: 0.4 }}
                      >
                        <svg className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: PHOTOGRAPHY.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <p className="text-gray-300">{highlight}</p>
                      </motion.div>
                    ))}
                  </div>
                </section>
              </motion.div>

              {/* Right Column - Sidebar */}
              <motion.aside
                className="space-y-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                {/* Gear Card */}
                <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-6 border border-white/10 sticky top-24">
                  <h3 className="text-xs font-mono tracking-widest uppercase mb-4 text-gray-400">GEAR</h3>
                  <div className="space-y-2">
                    {project.gear.map((item, i) => (
                      <motion.p
                        key={i}
                        className="text-sm text-gray-300 flex items-center gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i, duration: 0.3 }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: PHOTOGRAPHY.primary }} />
                        {item}
                      </motion.p>
                    ))}
                  </div>
                </div>

                {/* Stats Card */}
                <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xs font-mono tracking-widest uppercase mb-4 text-gray-400">STATISTICS</h3>
                  <div className="space-y-4">
                    {project.stats.map((stat, i) => (
                      <motion.div
                        key={i}
                        className="flex items-baseline justify-between"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * i, duration: 0.3 }}
                      >
                        <span className="text-gray-400 text-sm">{stat.label}</span>
                        <span className="font-bold text-xl font-mono" style={{ color: PHOTOGRAPHY.primary }}>{stat.value}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Navigation */}
                <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xs font-mono tracking-widest uppercase mb-4 text-gray-400">NAVIGATE</h3>
                  <div className="space-y-3">
                    <Link
                      href="/photography"
                      className="block px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-white/5 flex items-center gap-3"
                    >
                      <svg className="w-5 h-5" style={{ color: PHOTOGRAPHY.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                      All Galleries
                    </Link>
                    <Link
                      href="/engineering"
                      className="block px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-white/5 flex items-center gap-3"
                    >
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-8 4-8" />
                      </svg>
                      View Engineering
                    </Link>
                  </div>
                </div>
              </motion.aside>
            </div>
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="px-6 md:px-12 py-8 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm font-mono tracking-wider">
              ANISH SADVILKAR — PHOTOGRAPHER
            </p>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm">← WORLDS</Link>
              <Link href="/photography" className="text-gray-400 hover:text-white transition-colors text-sm">GALLERIES</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function PhotographyCaseStudyPage() {
  return (
    <Suspense fallback={<CaseStudyLoading />}>
      <CaseStudyContent />
    </Suspense>
  );
}