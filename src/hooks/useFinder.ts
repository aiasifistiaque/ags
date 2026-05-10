import { useContext } from 'react';
import { FinderContext } from '@/context/FinderContext';

export function useFinder() {
  const ctx = useContext(FinderContext);
  if (!ctx) throw new Error('useFinder must be used inside FinderProvider');
  return ctx;
}
