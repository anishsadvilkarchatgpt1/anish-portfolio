import { CursorProvider } from '@/app/tracking/cursor-context';
import { SplitScreen } from '@/components/ui/split-screen';

export const metadata = {
  title: 'Anish Sadvilkar | Mechanical Engineer & Photographer',
  description: 'Two Worlds. One Mind. Mechanical Engineering and Photography portfolio.',
};

export default function Home() {
  return (
    <CursorProvider>
      <SplitScreen />
    </CursorProvider>
  );
}