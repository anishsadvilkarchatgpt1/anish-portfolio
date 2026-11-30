// Components barrel export
export { SplitScreen } from './ui/split-screen';
export { SidePanel } from './ui/side-panel';
export { PortraitScene } from './three/portrait-scene';

// Animations
export { fadeIn, staggeredChildren, hoverTap } from './animations/fade-in';
export { useFaceTracking } from './animations/use-face-tracking';

// Hooks
export { useMousePosition } from '@/hooks/use-mouse-position';
export { useCursor, CursorProvider } from '@/app/tracking/cursor-context';

// Constants
export * from '@/lib/constants';
export { cn } from '@/lib/helpers';