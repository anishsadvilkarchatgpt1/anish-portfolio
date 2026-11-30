/**
 * Design Constants
 * Two Worlds. One Mind. Portfolio
 */

// Breakpoints
export const BREAKPOINTS = {
  mobile: 640,
  tablet: 1024,
  desktop: 1280,
  widescreen: 1536,
} as const;

// Color Palettes
export const ENGINEERING = {
  primary: '#00f3ff',
  secondary: '#7b2ff7',
  accent: '#00d4ff',
  background: '#0a0f1a',
  glass: 'rgba(0, 243, 255, 0.08)',
  glassBorder: 'rgba(0, 243, 255, 0.15)',
  text: '#ffffff',
  textMuted: '#a0a0b0',
} as const;

export const PHOTOGRAPHY = {
  primary: '#ff9e00',
  secondary: '#ff2a6d',
  accent: '#ff6b35',
  background: '#1a0f23',
  glass: 'rgba(255, 158, 0, 0.08)',
  glassBorder: 'rgba(255, 158, 0, 0.15)',
  text: '#ffffff',
  textMuted: '#c0a0ff',
} as const;

// Animation Timings
export const ANIMATIONS = {
  duration: {
    fast: 0.2,
    normal: 0.4,
    slow: 0.8,
    verySlow: 1.6,
  },
  easing: {
    out: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    in: 'cubic-bezier(0.55, 0.055, 0.67, 1)',
    inOut: 'cubic-bezier(0.47, 0, 0.745, 0.715)',
    bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
} as const;

// Spacing Scale (8-point grid)
export const SPACING = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  xxl: '3rem',     // 48px
  xxxl: '4rem',    // 64px
} as const;

// Engineering Skills
export const ENGINEERING_SKILLS = [
  'SolidWorks & Mechanical CAD',
  'Mechanical Design',
  'Fabrication & Prototyping',
  'CNC & Manufacturing',
  'Vehicle & Chassis Design',
  'Robotics & Mechanisms',
  'Load Analysis',
  'Sensors & System Integration',
] as const;

// Photography & Leadership Skills
export const PHOTOGRAPHY_SKILLS = [
  'Event Photography',
  'Digital Branding & Social Media',
  'Photography & Visual Storytelling',
  'Content Strategy',
  'Team Leadership',
] as const;

// Education
export const EDUCATION = {
  degree: 'B.Tech Mechanical Engineering',
  institution: 'VIT Chennai',
  period: '2023–2027',
  status: 'Pursuing',
} as const;

// Project Lists
export const ENGINEERING_PROJECTS = [
  { id: 'cnc-plotter', title: 'CNC Plotter Machine', category: 'CNC & Manufacturing' },
  { id: 'mechanised-rover', title: 'Mechanised Rover', category: 'Robotics & Mechanisms' },
  { id: 'autonomous-submarine', title: 'Autonomous Submarine', category: 'Robotics & Sensors' },
  { id: 'agricultural-drone', title: 'Agricultural Drone', category: 'Vehicle Design' },
  { id: 'robotic-arm', title: 'Robotic Arm', category: 'Robotics & Mechanisms' },
  { id: 'contactless-thermometer', title: 'Contactless Thermometer', category: 'Sensors & Integration' },
  { id: 'dreadnaught-chassis', title: 'Dreadnaught Team – Chassis & Hull Design', category: 'Vehicle & Chassis Design' },
  { id: 'tafe-assembly', title: 'TAFE × VIT – Assembly Station Design', category: 'Manufacturing & Prototyping' },
] as const;

export const PHOTOGRAPHY_PROJECTS = [
  { id: 'event-photography', title: 'Event Photography', category: 'Events' },
  { id: 'photography-club', title: 'Photography Club Leadership', category: 'Leadership' },
  { id: 'social-media-branding', title: 'Digital Branding & Social Media', category: 'Branding' },
  { id: 'visual-storytelling', title: 'Visual Storytelling Portfolio', category: 'Portfolio' },
] as const;

// Detailed Engineering Case Studies
export const ENGINEERING_CASE_STUDIES: Record<string, {
  title: string;
  category: string;
  description: string;
  longDescription: string;
  role: string;
  duration: string;
  tools: string[];
  challenges: string[];
  solutions: string[];
  images: string[];
  results: string[];
}> = {
  'cnc-plotter': {
    title: 'CNC Plotter Machine',
    category: 'CNC & Manufacturing',
    description: 'A precision 3-axis CNC plotter built from scratch for PCB milling and 2D plotting.',
    longDescription: 'Designed and fabricated a 3-axis CNC plotter capable of PCB milling, vinyl cutting, and precision 2D plotting. The project involved mechanical design, frame fabrication, stepper motor control, and G-code interpretation.',
    role: 'Mechanical Designer & Fabricator',
    duration: '3 months',
    tools: ['SolidWorks', 'Arduino', 'GRBL', 'CNC Router', 'Aluminum Extrusion', 'Stepper Motors'],
    challenges: [
      'Achieving sub-millimeter precision on a budget frame',
      'Rigid frame design to minimize vibration during milling',
      'Integrating GRBL firmware with custom hardware',
      'Designing a modular tool holder for multiple bit sizes',
    ],
    solutions: [
      'C-channel aluminum extrusion frame with steel reinforcement plates',
      'GT2 belt drive with NEMA 17 steppers and microstepping drivers',
      'Custom Arduino Uno shield for limit switches and spindle control',
      'Quick-change collet system supporting 1/8" and 1/4" shanks',
    ],
    images: [
      '/projects/cnc-plotter/hero.jpg',
      '/projects/cnc-plotter/frame.jpg',
      '/projects/cnc-plotter/electronics.jpg',
      '/projects/cnc-plotter/output.jpg',
    ],
    results: [
      'Achieved 0.1mm positioning accuracy',
      'Successfully milled 2-layer PCBs with 0.2mm traces',
      'Open-source design shared on GitHub',
    ],
  },
  'mechanised-rover': {
    title: 'Mechanised Rover',
    category: 'Robotics & Mechanisms',
    description: 'A 6-wheel drive rover with rocker-bogie suspension for rough terrain traversal.',
    longDescription: 'Built a planetary rover prototype featuring a rocker-bogie suspension system for maintaining ground contact on uneven terrain. The rover uses differential steering and carries a sensor payload for autonomous navigation experiments.',
    role: 'Mechanical Lead',
    duration: '4 months',
    tools: ['SolidWorks', '3D Printing', 'Arduino', 'ROS', 'LiDAR', 'IMU'],
    challenges: [
      'Designing a functional rocker-bogie mechanism with 3D printed parts',
      'Balancing weight distribution for stability on inclines',
      'Integrating sensor suite within limited chassis volume',
      'Power management for 2+ hour autonomous operation',
    ],
    solutions: [
      'Parametric rocker-bogie design in SolidWorks with printed bearings',
      'Low-center-of-gravity battery placement, 60/40 front/rear split',
      'Modular sensor mast with quick-release mounting',
      'Dual 18650 pack with 5V/12V regulation and sleep modes',
    ],
    images: [
      '/projects/mechanised-rover/hero.jpg',
      '/projects/mechanised-rover/suspension.jpg',
      '/projects/mechanised-rover/electronics.jpg',
      '/projects/mechanised-rover/field-test.jpg',
    ],
    results: [
      'Traversed 30° inclines and 15cm obstacles',
      'Carried 2kg payload including LiDAR and camera',
      'Demonstrated at VIT Tech Fest 2024',
    ],
  },
  'autonomous-submarine': {
    title: 'Autonomous Submarine',
    category: 'Robotics & Sensors',
    description: 'An AUV prototype for underwater inspection with depth control and obstacle avoidance.',
    longDescription: 'Developed an Autonomous Underwater Vehicle (AUV) prototype for shallow water inspection tasks. The vehicle features pressure-rated hull, depth-hold PID control, and forward-looking sonar for obstacle detection.',
    role: 'Systems Integrator & Hull Designer',
    duration: '5 months',
    tools: ['SolidWorks', 'ANSYS', 'STM32', 'PID Control', 'Sonar', '3D Printing', 'Acrylic Tubing'],
    challenges: [
      'Designing a pressure-rated hull for 10m depth (2 bar)',
      'Waterproof cable penetrators for thrusters and sensors',
      'Stable depth control with buoyancy compensation',
      'Real-time obstacle avoidance with limited compute',
    ],
    solutions: [
      'Clear acrylic tube with O-ring sealed end caps, FEA validated',
      'Custom 3D printed penetrators with epoxy potting',
      'Active ballast tank with peristaltic pump for trim adjustment',
      'STM32H7 running lightweight obstacle avoidance algorithm',
    ],
    images: [
      '/projects/autonomous-submarine/hero.jpg',
      '/projects/autonomous-submarine/hull.jpg',
      '/projects/autonomous-submarine/pool-test.jpg',
      '/projects/autonomous-submarine/sonar.jpg',
    ],
    results: [
      'Pressure tested to 15m (1.5x safety factor)',
      'Maintained ±10cm depth hold in pool tests',
      'Detected 10cm obstacles at 2m range',
    ],
  },
  'agricultural-drone': {
    title: 'Agricultural Drone',
    category: 'Vehicle Design',
    description: 'Hexacopter UAV designed for precision crop spraying with 10L payload capacity.',
    longDescription: 'Designed a hexacopter platform for agricultural spraying operations. The airframe uses carbon fiber tubes and 3D printed junctions, optimized for 10L liquid payload with 20-minute flight time.',
    role: 'Airframe Designer',
    duration: '4 months',
    tools: ['SolidWorks', 'Carbon Fiber', '3D Printing', 'Pixhawk', 'Mission Planner', 'CFD'],
    challenges: [
      'Structural optimization for 10kg takeoff weight',
      'Vibration isolation for flight controller',
      'Chemical-resistant tank and plumbing integration',
      'Foldable arm design for transport',
    ],
    solutions: [
      'Topology-optimized motor mounts, 30% weight reduction',
      'Silicone damper mounts for Pixhawk cube',
      'HDPE tank with quick-disconnect fittings and agitation',
      'Hinged carbon tube arms with spring-loaded locks',
    ],
    images: [
      '/projects/agricultural-drone/hero.jpg',
      '/projects/agricultural-drone/frame.jpg',
      '/projects/agricultural-drone/spray-system.jpg',
      '/projects/agricultural-drone/flight-test.jpg',
    ],
    results: [
      '10L payload, 18min hover time at max weight',
      'Spray width 3m at 2m altitude',
      'Completed DGCA type certification documentation',
    ],
  },
  'robotic-arm': {
    title: 'Robotic Arm',
    category: 'Robotics & Mechanisms',
    description: '5-DOF desktop robotic arm with repeatability under 0.5mm for pick-and-place tasks.',
    longDescription: 'Designed and built a 5-degree-of-freedom articulated robotic arm for desktop automation. Features harmonic drive-inspired joint reduction, custom PCB for motor control, and Python-based inverse kinematics.',
    role: 'Mechanical & Control Systems Designer',
    duration: '4 months',
    tools: ['SolidWorks', 'Fusion 360', 'STM32', 'Python', 'IK Solver', '3D Printing', 'NEMA 17'],
    challenges: [
      'Achieving sub-mm repeatability with 3D printed components',
      'Compact joint design with high reduction ratio',
      'Cable management through rotating joints',
      'Real-time inverse kinematics on microcontroller',
    ],
    solutions: [
      'Metal gear servos for base/shoulder, harmonic drive for wrist',
      'Cycloidal drive design for joints 3-5 (80:1 reduction)',
      'Internal cable routing with PTFE tubes and strain relief',
      'STM32F4 running optimized IK with 1kHz control loop',
    ],
    images: [
      '/projects/robotic-arm/hero.jpg',
      '/projects/robotic-arm/joints.jpg',
      '/projects/robotic-arm/control.jpg',
      '/projects/robotic-arm/demo.jpg',
    ],
    results: [
      '0.3mm repeatability at 300mm reach',
      '500g payload at full extension',
      'ROS 2 compatible with MoveIt configuration',
    ],
  },
  'contactless-thermometer': {
    title: 'Contactless Thermometer',
    category: 'Sensors & Integration',
    description: 'MLX90640-based thermal camera array for non-contact temperature screening.',
    longDescription: 'Developed a handheld thermal screening device using the MLX90640 32x24 IR array. Features real-time temperature mapping, fever detection algorithm, and data logging for contact tracing.',
    role: 'Embedded Systems Engineer',
    duration: '2 months',
    tools: ['STM32', 'MLX90640', 'I2C', 'PCB Design', 'KiCad', 'FreeRTOS', 'LVGL'],
    challenges: [
      'Thermal calibration for ±0.3°C accuracy at 1m distance',
      'Real-time 32x24 interpolation on Cortex-M4',
      'Emissivity compensation for different surface types',
      'Battery optimization for 8-hour continuous operation',
    ],
    solutions: [
      'Two-point calibration with blackbody reference',
      'Bilinear interpolation + rolling average filter',
      'User-selectable emissivity presets (skin, metal, ceramic)',
      'Dynamic frequency scaling + display sleep mode',
    ],
    images: [
      '/projects/contactless-thermometer/hero.jpg',
      '/projects/contactless-thermometer/pcb.jpg',
      '/projects/contactless-thermometer/ui.jpg',
      '/projects/contactless-thermometer/calibration.jpg',
    ],
    results: [
      '±0.3°C accuracy validated against clinical thermometer',
      '50Hz frame rate with interpolation',
      'Deployed at campus entry points (2021-2022)',
    ],
  },
  'dreadnaught-chassis': {
    title: 'Dreadnaught Team – Chassis & Hull Design',
    category: 'Vehicle & Chassis Design',
    description: 'SAE BAJA competition vehicle chassis with roll cage, suspension geometry, and hull integration.',
    longDescription: 'Led the chassis and hull design for Team Dreadnaught\'s SAE BAJA all-terrain vehicle. Responsible for spaceframe design, FEA validation, suspension kinematics, and driver ergonomics within rule constraints.',
    role: 'Chassis Design Lead',
    duration: '6 months',
    tools: ['SolidWorks', 'ANSYS', 'FEA', 'GD&T', 'CNC Tube Bending', 'MIG Welding'],
    challenges: [
      'Meeting SAE BAJA roll cage rules while minimizing weight',
      'Optimizing suspension geometry for 250mm travel',
      'Integrating composite hull with steel spaceframe',
      'Driver accommodation for 5th-95th percentile',
    ],
    solutions: [
      'Triangulated spaceframe, 4130 chromoly, 28kg bare frame',
      'Double A-arm front, trailing arm rear with adjustable geometry',
      'Bolt-on fiberglass hull with structural adhesive bonding',
      'Adjustable pedal box and seat mount with 4-position settings',
    ],
    images: [
      '/projects/dreadnaught-chassis/hero.jpg',
      '/projects/dreadnaught-chassis/frame.jpg',
      '/projects/dreadnaught-chassis/fea.jpg',
      '/projects/dreadnaught-chassis/competition.jpg',
    ],
    results: [
      'Passed technical inspection at SAE BAJA India 2024',
      'Frame deflection <2mm under 3g bump load',
      'Ranked Top 15 in design evaluation',
    ],
  },
  'tafe-assembly': {
    title: 'TAFE × VIT – Assembly Station Design',
    category: 'Manufacturing & Prototyping',
    description: 'Ergonomic assembly workstation for tractor component line with poka-yoke fixtures.',
    longDescription: 'Industry-sponsored project with TAFE (Tractors and Farm Equipment) to redesign an assembly station for a critical tractor sub-assembly. Applied lean manufacturing principles, poka-yoke fixture design, and ergonomic optimization.',
    role: 'Manufacturing Engineering Intern',
    duration: '3 months',
    tools: ['SolidWorks', 'Time Study', 'MTM', 'Poka-Yoke', '5S', 'Kaizen', 'Rapid Prototyping'],
    challenges: [
      'Reducing cycle time from 12min to under 8min per unit',
      'Eliminating 3 recurring assembly defects',
      'Accommodating 4 product variants on single station',
      'Operator fatigue reduction for 8-hour shifts',
    ],
    solutions: [
      'Modular fixture with quick-change nests for variants',
      'Color-coded torque wrenches with angle verification',
      'Height-adjustable work surface with parts presentation',
      'Shadow board tooling with sensor-based presence detection',
    ],
    images: [
      '/projects/tafe-assembly/hero.jpg',
      '/projects/tafe-assembly/fixture.jpg',
      '/projects/tafe-assembly/station.jpg',
      '/projects/tafe-assembly/before-after.jpg',
    ],
    results: [
      'Cycle time reduced to 7.2min (40% improvement)',
      'Zero defects in 6-month pilot run',
      'Adopted across 3 production lines at TAFE',
    ],
  },
};

// Detailed Photography Case Studies
export const PHOTOGRAPHY_CASE_STUDIES: Record<string, {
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
  'event-photography': {
    title: 'Event Photography',
    category: 'Events',
    description: 'Capturing the energy, emotion, and decisive moments of live events and performances.',
    longDescription: 'Event photography demands anticipation, technical precision, and the ability to disappear into the crowd while remaining hyper-aware of every unfolding moment. This body of work spans college fests, technical conferences, cultural celebrations, and live performances — each requiring a different visual language but unified by the pursuit of authentic human connection under unpredictable lighting.',
    duration: '2022 — Present',
    gear: ['Sony A7R IV', 'Sony A9 II', 'GM 24-70mm f/2.8', 'GM 70-200mm f/2.8', 'GM 16-35mm f/2.8', 'Profoto A10', 'Godox V1'],
    approach: [
      'Pre-event venue scouting for light mapping and position planning',
      'Dual-body setup: wide for context, telephoto for intimacy',
      'Silent shutter mode for unobtrusive documentary moments',
      'Real-time backup to dual cards + wireless tether for client review',
      'Custom picture profiles for consistent skin tones under mixed lighting',
    ],
    highlights: [
      'Official photographer for VIT Chennai tech fests (2023, 2024)',
      'Covered 15+ inter-college cultural festivals across South India',
      'Shot TEDxVITChennai speaker portraits and event coverage',
      'Delivered 2000+ edited images for GraVITas 2024 within 48 hours',
    ],
    images: [
      '/projects/event-photography/hero.jpg',
      '/projects/event-photography/gravitas.jpg',
      '/projects/event-photography/tedx.jpg',
      '/projects/event-photography/cultural-fest.jpg',
      '/projects/event-photography/concert.jpg',
    ],
    stats: [
      { label: 'Events Covered', value: '25+' },
      { label: 'Images Delivered', value: '15,000+' },
      { label: 'Major Fests', value: '8' },
      { label: 'Turnaround', value: '<48 hrs' },
    ],
  },
  'photography-club': {
    title: 'Photography Club Leadership',
    category: 'Leadership',
    description: 'Building and leading a 100+ member photography community as Vice President.',
    longDescription: 'As Vice President of the VIT Chennai Photography Club (2023-2025), I spearheaded the transformation from a casual interest group into a structured learning community. Initiatives included weekly photowalks, technical workshops, alumni mentorship programs, and the club\'s first annual exhibition.',
    duration: '2023 — 2025',
    gear: ['Community Building', 'Event Management', 'Curriculum Design', 'Mentorship'],
    approach: [
      'Structured 12-week "Photo Fundamentals" curriculum for beginners',
      'Monthly themed photowalks across Chennai neighborhoods',
      'Industry expert talks: 8 sessions with working professionals',
      'Peer critique sessions fostering constructive feedback culture',
      'Annual "Frames" exhibition showcasing 50+ student works',
    ],
    highlights: [
      'Grew membership from 40 to 120+ active members',
      'Secured ₹2L sponsorship from Sony India for workshop gear',
      'Organized South India Inter-College Photography Meet (200+ participants)',
      'Club awarded "Best Technical Society" at VIT Chennai 2024',
    ],
    images: [
      '/projects/photography-club/hero.jpg',
      '/projects/photography-club/workshop.jpg',
      '/projects/photography-club/exhibition.jpg',
      '/projects/photography-club/photowalk.jpg',
      '/projects/photography-club/team.jpg',
    ],
    stats: [
      { label: 'Members', value: '120+' },
      { label: 'Workshops Conducted', value: '24' },
      { label: 'Exhibitions', value: '2' },
      { label: 'Sponsorship', value: '₹2L' },
    ],
  },
  'social-media-branding': {
    title: 'Digital Branding & Social Media',
    category: 'Branding',
    description: 'Visual identity and content strategy for student organizations and events.',
    longDescription: 'As MLA Social Media Lead, developed comprehensive visual identities for student government campaigns and major campus events. This work spans brand strategy, content calendars, motion graphics, and community engagement — translating organizational goals into visual narratives that resonate with the student body.',
    duration: '2023 — Present',
    gear: ['Adobe Creative Suite', 'Figma', 'After Effects', 'Content Strategy', 'Analytics'],
    approach: [
      'Brand audit and visual identity system development',
      'Platform-specific content strategy (Instagram, LinkedIn, Twitter)',
      'Motion graphics templates for consistent event announcements',
      'Data-driven posting schedule optimization',
      'UGC campaigns encouraging student participation',
    ],
    highlights: [
      'Designed brand identity for VIT Chennai Student Council 2024-25',
      'Grew MLA Instagram from 2k to 12k followers in 8 months',
      'Created motion graphics package for 5 major campus events',
      'Achieved 4.2% engagement rate (industry avg: 1.5%)',
    ],
    images: [
      '/projects/social-media-branding/hero.jpg',
      '/projects/social-media-branding/council-brand.jpg',
      '/projects/social-media-branding/event-graphics.jpg',
      '/projects/social-media-branding/motion-reel.jpg',
      '/projects/social-media-branding/analytics.jpg',
    ],
    stats: [
      { label: 'Followers Gained', value: '10k+' },
      { label: 'Engagement Rate', value: '4.2%' },
      { label: 'Events Branded', value: '12' },
      { label: 'Campaigns', value: '8' },
    ],
  },
  'visual-storytelling': {
    title: 'Visual Storytelling Portfolio',
    category: 'Portfolio',
    description: 'Curated collection of documentary and fine art photography projects.',
    longDescription: 'A personal body of work exploring visual narrative through documentary and fine art approaches. Projects range from long-form photo essays on local communities to experimental series exploring light, geometry, and the passage of time. Each series is conceived as a complete narrative with intentional sequencing and presentation.',
    duration: '2021 — Present',
    gear: ['Sony A7R IV', 'Leica M11', 'Voigtlander 35mm f/1.2', 'GM 85mm f/1.4', 'Film: Portra 400, HP5+'],
    approach: [
      'Project-based workflow: research → shooting → editing → sequencing',
      'Hybrid digital/film process for texture and intention',
      'Print-first editing calibrated for exhibition output',
      'Accompanying text/poetry for contextual depth',
      'Self-published zines as final form for select series',
    ],
    highlights: [
      'Photo essay "Monsoon Mechanics" — Chennai\'s workshop culture',
      'Series "Concrete Geometries" — brutalist architecture studies',
      'Zine "Night Shift" — 24 hours in a government hospital (50 copies)',
      'Selected for Chennai Photo Biennale open call 2024',
    ],
    images: [
      '/projects/visual-storytelling/hero.jpg',
      '/projects/visual-storytelling/monsoon.jpg',
      '/projects/visual-storytelling/concrete.jpg',
      '/projects/visual-storytelling/night-shift.jpg',
      '/projects/visual-storytelling/biennale.jpg',
    ],
    stats: [
      { label: 'Completed Series', value: '6' },
      { label: 'Zines Published', value: '3' },
      { label: 'Exhibitions', value: '2' },
      { label: 'Biennale Selections', value: '1' },
    ],
  },
};