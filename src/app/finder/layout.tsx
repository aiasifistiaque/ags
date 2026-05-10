import { FinderProvider } from '@/context/FinderContext';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'University Finder',
  description: 'Answer 8 quick questions and get personalised university recommendations from AGS.',
};

export default function FinderLayout({ children }: { children: ReactNode }) {
  return <FinderProvider>{children}</FinderProvider>;
}
