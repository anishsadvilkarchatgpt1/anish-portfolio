# Photography Portfolio Expansion Requirements

**Status:** Documented for future implementation  
**Priority:** Post-landing-page completion  
**Last Updated:** 2026-11-29

---

## Overview

This document captures the requirements for expanding the Photography portfolio from the current 4 projects to 8 distinct categories with deeper case studies. The architecture must remain modular and separate from Engineering, with the landing page supporting transitions to either portfolio.

---

## Current State (4 Projects)

| ID | Title | Category | Status |
|----|-------|----------|--------|
| `events` | Event Photography | Events | ✅ Implemented |
| `street` | Street Photography | Street | ✅ Implemented |
| `portraits` | Portrait Sessions | Portraits | ✅ Implemented |
| `architectural` | Architectural Photography | Architecture | ✅ Implemented |

---

## Target State (8 Categories)

### 1. Events Photography (Existing)
- **Focus:** Concerts, conferences, festivals, cultural celebrations
- **Key metrics:** 50+ events, 25,000+ images, 12 publications, 85% repeat clients
- **Gear:** Sony A7R IV, A9 II, GM 24-70/70-200/16-35 f/2.8, Profoto A10, Godox V1

### 2. Street Photography (Existing)
- **Focus:** Urban geometry, light/shadow interplay, candid moments
- **Key metrics:** Exhibited in "Urban Perspectives" (2023), LensCulture Top 100, self-published zine
- **Gear:** Leica M11, Summilux 35mm f/1.4, Summicron 50mm f/2, Ricoh GR IIIx

### 3. Portrait Photography (Existing → Expand)
- **Focus:** Environmental portraits, studio work, creative concepts
- **Needs:** Detailed case study data, gear list, approach methodology, highlights

### 4. Architectural Photography (Existing → Expand)
- **Focus:** Built environment, interior/exterior, structural geometry
- **Needs:** Detailed case study data, gear list, approach methodology, highlights

### 5. Documentary Photography (NEW)
- **Focus:** Long-form visual narratives, social stories, cultural documentation
- **Requirements:**
  - Series-based approach (not single events)
  - Ethical considerations documentation
  - Long-term project timeline tracking
  - Publication/exhibition history

### 6. Landscape/Nature Photography (NEW)
- **Focus:** Natural environments, dramatic light, seasonal change
- **Requirements:**
  - Location scouting workflow
  - Weather/light planning integration
  - Print/sales tracking
  - Gear: Large format or high-res digital, tilt-shift, filters

### 7. Commercial/Product Photography (NEW)
- **Focus:** Brand work, product shots, advertising campaigns
- **Requirements:**
  - Client roster (anonymized if needed)
  - Creative direction process
  - Post-production workflow
  - Licensing/usage tracking

### 8. Experimental/Alternative Processes (NEW)
- **Focus:** Analog, wet plate, cyanotype, photograms, hybrid digital-analog
- **Requirements:**
  - Process documentation
  - Material/supply tracking
  - Exhibition history
  - Technical notes for reproducibility

---

## Architecture Requirements

### 1. Modular Separation from Engineering
```
src/
├── app/
│   ├── photography/
│   │   ├── [id]/page.tsx          # Dynamic route - case studies
│   │   ├── page.tsx               # Gallery index (current)
│   │   └── constants/             # Photography-specific constants
│   └── engineering/               # Separate, no shared components
├── components/
│   ├── photography/               # Photography-specific components
│   └── three/                     # Shared 3D (avatar only)
├── lib/
│   ├── constants/
│   │   ├── photography.ts         # Photography data
│   │   └── engineering.ts         # Engineering data
│   └── helpers/
└── tracking/
    └── cursor-context.tsx         # Shared cursor tracking
```

### 2. Constants Structure (`src/lib/constants/photography.ts`)
```typescript
export const PHOTOGRAPHY = {
  primary: '#ff9e00',      // Amber
  secondary: '#ff2a6d',    // Rose
  accent: '#ffcc00',       // Gold
  background: '#1a0f23',   // Deep purple-black
};

export const PHOTOGRAPHY_PROJECTS = [
  { id: 'events', title: 'Event Photography', category: 'Events' },
  { id: 'street', title: 'Street Photography', category: 'Street' },
  { id: 'portraits', title: 'Portrait Sessions', category: 'Portraits' },
  { id: 'architectural', title: 'Architectural Photography', category: 'Architecture' },
  // NEW - to be added:
  { id: 'documentary', title: 'Documentary Series', category: 'Documentary' },
  { id: 'landscape', title: 'Landscape & Nature', category: 'Landscape' },
  { id: 'commercial', title: 'Commercial & Product', category: 'Commercial' },
  { id: 'experimental', title: 'Alternative Processes', category: 'Experimental' },
];

export const PHOTOGRAPHY_SKILLS = [
  'Event Coverage', 'Street Photography', 'Portraiture', 'Architectural',
  'Documentary Storytelling', 'Landscape', 'Commercial Lighting', 'Alternative Processes',
  'Low-Light Mastery', 'Color Grading', 'Print Production', 'Visual Narrative',
];

export const PHOTOGRAPHY_CASE_STUDIES = {
  // 8 entries with full schema
};
```

### 3. Case Study Schema (Consistent Across All 8)
```typescript
interface PhotographyCaseStudy {
  title: string;
  category: string;
  description: string;           // Short (hero)
  longDescription: string;       // Detailed (overview section)
  duration: string;              // e.g., "2021 — Present"
  gear: string[];                // Equipment list
  approach: string[];            // Methodology steps
  highlights: string[];          // Achievements/metrics
  images: string[];              // Paths to /public/projects/{id}/
  stats: { label: string; value: string }[];  // KPI cards
}
```

### 4. Landing Page Transition Support
The current `SplitScreen` component in `src/components/ui/split-screen.tsx` already supports:
- Three-column layout: Engineering (left) | Avatar (center) | Photography (right)
- Hover zones triggering `setHoveredSide('left' | 'right')`
- Portrait gaze tracking toward hovered side
- `SwitchUniverseButton` at bottom center for explicit navigation
- Mobile-responsive stacking (Engineering → Avatar → Photography)

**No changes needed** to landing page architecture for photography expansion.

---

## Implementation Phases

### Phase 1: Data Layer (No UI Changes)
- [ ] Create `src/lib/constants/photography.ts` with full 8-project data
- [ ] Define `PHOTOGRAPHY_CASE_STUDIES` with complete schema for all 8
- [ ] Add placeholder image paths: `/public/projects/{id}/hero.jpg`, etc.

### Phase 2: Gallery Index Page (`/photography`)
- [ ] Update grid to show 8 projects (2×4 or 3×3 with featured)
- [ ] Add category filtering/tags
- [ ] Maintain existing animations/stagger

### Phase 3: Case Study Pages (`/photography/[id]`)
- [ ] Dynamic route already exists with Suspense boundary
- [ ] Component `CaseStudyContent` reads from `PHOTOGRAPHY_CASE_STUDIES`
- [ ] Ensure all 8 IDs resolve correctly
- [ ] Test fallback for missing IDs → `notFound()`

### Phase 4: Photography-Specific Components
- [ ] Create `src/components/photography/` if needed
- [ ] Reuse existing `ProjectCard`, `StatCard`, `FloatingShapes`
- [ ] Add category-specific visual treatments (optional)

### Phase 5: Asset Preparation
- [ ] Create `/public/projects/{id}/` directories for all 8
- [ ] Add hero images, gallery images
- [ ] Optimize: WebP, multiple sizes, blur placeholders

---

## Design Consistency Rules

| Element | Engineering | Photography |
|---------|-------------|-------------|
| Primary Color | `#00f3ff` (Cyan) | `#ff9e00` (Amber) |
| Secondary | `#7b2ff7` (Purple) | `#ff2a6d` (Rose) |
| Background | `#0a0f1a` (Blue-black) | `#1a0f23` (Purple-black) |
| Glass Effect | `glass-engineering` | `glass-photography` |
| Text Gradient | `text-gradient-engineering` | `text-gradient-photography` |
| Cursor | `crosshair` | `grab` |
| Shapes | Geometric (tri, square, circle) | Organic (circle, ellipse, blob) |
| Animations | Precise, mechanical | Fluid, organic |

---

## Testing Checklist

- [ ] `/photography` loads all 8 project cards
- [ ] Each `/photography/{id}` renders case study correctly
- [ ] Navigation between Engineering ↔ Photography works from any page
- [ ] Landing page hover zones still trigger avatar gaze
- [ ] Mobile responsive: stacks correctly at <768px
- [ ] Reduced motion: animations disabled, static fallbacks show
- [ ] Build passes: `npm run build` exits 0
- [ ] No TypeScript errors
- [ ] No console errors in browser

---

## Dependencies & Blockers

**None currently.** The landing page and avatar are complete. Photography expansion is independent and can begin immediately after this documentation.

**Future consideration:** If photography case studies need 3D scene integration (e.g., camera model in avatar's hand when photography side hovered), that would require coordination with `portrait-scene.tsx`. Not needed for initial expansion.

---

## Notes for Implementation

1. **Don't modify** `src/components/ui/split-screen.tsx` - it's complete
2. **Don't modify** `src/components/three/portrait-scene.tsx` - avatar is complete
3. **Don't modify** `src/app/tracking/cursor-context.tsx` - tracking is complete
4. **Do create** `src/lib/constants/photography.ts` as single source of truth
5. **Do reuse** existing components (`ProjectCard`, `StatCard`, etc.) for consistency
6. **Do follow** the exact case study schema for all 8 categories
7. **Do test** at 1920px, 1366px, 768px, 375px viewports

---

## Related Files

- `src/app/photography/page.tsx` - Gallery index (update for 8 projects)
- `src/app/photography/[id]/page.tsx` - Case study dynamic route (verify 8 IDs work)
- `src/components/ui/split-screen.tsx` - Landing page (no changes needed)
- `src/app/tracking/cursor-context.tsx` - Shared cursor provider (no changes needed)
- `src/lib/constants/index.ts` - Export photography constants (add export)